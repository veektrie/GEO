import requests
import logging
import base64
import json
from .base import BaseAdapter


class TinaCMSAdapter(BaseAdapter):
    """
    Adapter for TinaCMS (Tina Cloud).
    Uses the Tina GraphQL Content API to create a new document as a draft
    in the connected GitHub repository via Tina's managed API layer.

    Required credentials:
        client_id    - Your Tina Cloud client ID
        token        - Tina Cloud Content API token (read/write)
        collection   - The Tina collection name (e.g., "post", "blog")

    Optional credentials:
        branch       - Git branch to write to (default: "main")
    """

    def __init__(self):
        self.last_published_url = None

    def deploy(self, payload: dict, credentials: dict) -> bool:
        client_id = credentials.get('client_id')
        token = credentials.get('token')
        collection = credentials.get('collection', 'post')
        branch = credentials.get('branch', 'main')

        if not all([client_id, token]):
            logging.error("TinaCMSAdapter: Missing credentials (client_id, token required).")
            return False

        endpoint = f"https://content.tinajs.io/1.0/content/{client_id}/github/{branch}"

        safe_slug = (
            payload['title']
            .lower()
            .replace(' ', '-')
            .replace(',', '').replace('.', '').replace(':', '').replace("'", '')
        )

        # Tina uses a GraphQL mutation to add a document
        # The relativePath maps to the file path in the GitHub repo
        relative_path = f"{safe_slug[:80]}.md"

        # Build the markdown with YAML frontmatter (standard for Tina/Next.js)
        frontmatter_lines = [
            "---",
            f"title: \"{payload['title']}\"",
            f"description: \"{payload.get('meta_description', '')}\"",
            f"slug: \"{safe_slug}\"",
            f"draft: true",
            f"strata_brief_id: {payload.get('id', '')}",
            "---",
        ]
        full_content = "\n".join(frontmatter_lines) + "\n\n" + payload.get('raw_markdown', payload['content'])

        # Tina GraphQL mutation
        mutation = """
        mutation addDocumentMutation($collection: String!, $relativePath: String!, $params: DocumentMutation!) {
          addPendingDocument(collection: $collection, relativePath: $relativePath, template: null)
          updateDocument(collection: $collection, relativePath: $relativePath, params: $params) {
            ... on Document {
              _sys { filename }
            }
          }
        }
        """

        variables = {
            "collection": collection,
            "relativePath": relative_path,
            "params": {
                collection: {
                    "title": payload['title'],
                    "body": payload.get('raw_markdown', ''),
                }
            }
        }

        headers = {
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json",
            "X-API-KEY": token,
        }

        try:
            logging.info(f"TinaCMSAdapter: Writing to collection '{collection}' on branch '{branch}'...")
            response = requests.post(
                endpoint,
                headers=headers,
                json={"query": mutation, "variables": variables},
                timeout=20
            )

            if response.status_code in [200, 201]:
                resp_data = response.json()
                if resp_data.get('errors'):
                    logging.error(f"TinaCMSAdapter: GraphQL error — {resp_data['errors']}")
                    return False

                self.last_published_url = f"https://app.tina.io/collections/{collection}"
                logging.info(f"TinaCMSAdapter: Draft created — {relative_path}")
                return True
            else:
                logging.error(f"TinaCMSAdapter: Failed {response.status_code} — {response.text[:300]}")
                return False

        except requests.exceptions.RequestException as e:
            logging.error(f"TinaCMSAdapter: Network error — {e}")
            return False

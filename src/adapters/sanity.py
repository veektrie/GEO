import requests
import logging
import base64
import json
from .base import BaseAdapter


class SanityAdapter(BaseAdapter):
    """
    Adapter for Sanity.io Headless CMS.
    Uses the Sanity Mutations API to create a new document as a draft.

    Required credentials:
        project_id   - Your Sanity project ID (e.g., "abc123xy")
        dataset      - Your dataset name (e.g., "production")
        token        - Sanity API token with Editor or Write permissions
        document_type - The Sanity schema type to create (e.g., "post", "article", "blogPost")

    Optional credentials:
        body_field   - The field name for body content (default: "body")
        slug_field   - The field name for slug (default: "slug")
    """

    def __init__(self):
        self.last_published_url = None

    def deploy(self, payload: dict, credentials: dict) -> bool:
        project_id = credentials.get('project_id')
        dataset = credentials.get('dataset', 'production')
        token = credentials.get('token')
        doc_type = credentials.get('document_type', 'post')
        body_field = credentials.get('body_field', 'body')

        if not all([project_id, token]):
            logging.error("SanityAdapter: Missing credentials (project_id, token required).")
            return False

        # Sanity Mutations API endpoint
        endpoint = f"https://{project_id}.api.sanity.io/v2021-06-07/data/mutate/{dataset}"

        # Build a slug from the title
        safe_slug = (
            payload['title']
            .lower()
            .replace(' ', '-')
            .replace(',', '').replace('.', '').replace(':', '').replace("'", '')
        )

        # Sanity draft documents use a "drafts." prefix on their _id
        draft_id = f"drafts.strata-{safe_slug[:60]}"

        # Sanity uses Portable Text (array of blocks) for rich text.
        # We convert the HTML content into a simple paragraph block structure.
        # For production, use @portabletext/to-html in reverse or a proper converter.
        portable_text_body = self._html_to_portable_text(payload['content'])

        document = {
            "_type": doc_type,
            "_id": draft_id,
            "title": payload['title'],
            "slug": {
                "_type": "slug",
                "current": safe_slug
            },
            body_field: portable_text_body,
            # Store AEO meta as custom fields
            "seoDescription": payload.get('meta_description', ''),
            "schemaMarkup": payload.get('schema', ''),
            # Strata attribution
            "_strata_brief_id": str(payload.get('id', '')),
        }

        mutations = [{"createOrReplace": document}]

        headers = {
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json",
        }

        try:
            logging.info(f"SanityAdapter: Writing draft to project {project_id} / {dataset}...")
            response = requests.post(
                endpoint,
                headers=headers,
                json={"mutations": mutations},
                timeout=20
            )

            if response.status_code in [200, 201]:
                self.last_published_url = (
                    f"https://{project_id}.sanity.studio/desk/{doc_type};{draft_id}"
                )
                logging.info(f"SanityAdapter: Draft created — {self.last_published_url}")
                return True
            else:
                logging.error(f"SanityAdapter: Failed {response.status_code} — {response.text[:300]}")
                return False

        except requests.exceptions.RequestException as e:
            logging.error(f"SanityAdapter: Network error — {e}")
            return False

    def _html_to_portable_text(self, html_content: str) -> list:
        """
        Converts plain HTML paragraphs into Sanity Portable Text block format.
        This is a lightweight converter for standard prose output from the Writer agent.
        """
        from html.parser import HTMLParser

        class ParagraphExtractor(HTMLParser):
            def __init__(self):
                super().__init__()
                self.blocks = []
                self._current_text = []
                self._in_block = False

            def handle_starttag(self, tag, attrs):
                if tag in ('p', 'h1', 'h2', 'h3', 'h4', 'li'):
                    self._in_block = True
                    self._current_text = []

            def handle_endtag(self, tag):
                if tag in ('p', 'h1', 'h2', 'h3', 'h4', 'li') and self._in_block:
                    text = ''.join(self._current_text).strip()
                    if text:
                        style = 'normal'
                        if tag in ('h1', 'h2', 'h3', 'h4'):
                            style = tag  # 'h1', 'h2', etc.
                        self.blocks.append({
                            "_type": "block",
                            "style": style,
                            "children": [{"_type": "span", "text": text}],
                            "markDefs": []
                        })
                    self._in_block = False

            def handle_data(self, data):
                if self._in_block:
                    self._current_text.append(data)

        extractor = ParagraphExtractor()
        extractor.feed(html_content)
        return extractor.blocks if extractor.blocks else [
            {"_type": "block", "style": "normal",
             "children": [{"_type": "span", "text": html_content}], "markDefs": []}
        ]

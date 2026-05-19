import requests
import logging
from .base import BaseAdapter


class WebflowAdapter(BaseAdapter):
    """
    Adapter for the Webflow CMS API (v2).
    Pushes as a draft to preserve Human-in-the-Loop review.
    Field slugs are configurable via credentials to support any collection schema.
    """

    def __init__(self):
        self.last_published_url = None

    def deploy(self, payload: dict, credentials: dict) -> bool:
        api_key = credentials.get('api_key')
        collection_id = credentials.get('collection_id')

        if not all([api_key, collection_id]):
            logging.error("WebflowAdapter: Missing credentials (api_key, collection_id).")
            return False

        # Allow custom field slug overrides via credentials — default to common slugs
        body_field = credentials.get('body_field', 'post-body')
        slug_field = credentials.get('slug_field', 'slug')

        endpoint = f"https://api.webflow.com/v2/collections/{collection_id}/items"

        safe_slug = (
            payload['title']
            .lower()
            .replace(' ', '-')
            .replace(',', '').replace('.', '').replace(':', '').replace("'", '')
        )

        data = {
            "isArchived": False,
            "isDraft": True,  # HUMAN-IN-THE-LOOP: Always push as draft
            "fieldData": {
                "name": payload['title'],
                slug_field: safe_slug,
                body_field: payload['content'],
            }
        }

        headers = {
            "Authorization": f"Bearer {api_key}",
            "accept": "application/json",
            "content-type": "application/json"
        }

        try:
            logging.info(f"WebflowAdapter: Connecting to collection {collection_id}...")
            response = requests.post(endpoint, headers=headers, json=data, timeout=20)

            if response.status_code in [200, 201]:
                resp_json = response.json()
                item_id = resp_json.get('id')
                # Construct the Webflow CMS editor link
                self.last_published_url = f"https://webflow.com/design/{collection_id}/items/{item_id}"
                logging.info(f"WebflowAdapter: Draft created (Item ID: {item_id})")
                return True
            else:
                logging.error(f"WebflowAdapter: Failed {response.status_code} — {response.text[:300]}")
                return False

        except requests.exceptions.RequestException as e:
            logging.error(f"WebflowAdapter: Network error — {e}")
            return False

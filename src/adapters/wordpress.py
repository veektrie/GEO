import requests
import logging
import json
from .base import BaseAdapter


class WordPressAdapter(BaseAdapter):
    """
    Adapter for the standard WordPress REST API.
    Converts the Headless JSON payload into a WP POST request.
    Pushes as 'pending' to preserve Human-in-the-Loop review.
    """

    def __init__(self):
        self.last_published_url = None

    def test_connection(self, credentials: dict) -> bool:
        """
        Performs an authenticated GET request to the WordPress API.
        Returns True if successful, False if unauthorized or unreachable.
        """
        wp_url = credentials.get('url')
        username = credentials.get('username')
        app_password = credentials.get('app_password')

        if not all([wp_url, username, app_password]):
            return False

        endpoint = f"{wp_url.rstrip('/')}/wp-json/wp/v2/users/me"
        try:
            response = requests.get(
                endpoint,
                auth=(username, app_password),
                timeout=10
            )
            return response.status_code == 200
        except requests.exceptions.RequestException:
            return False

    def deploy(self, payload: dict, credentials: dict) -> bool:
        wp_url = credentials.get('url')
        username = credentials.get('username')
        app_password = credentials.get('app_password')

        if not all([wp_url, username, app_password]):
            logging.error("WordPressAdapter: Missing credentials (url, username, app_password).")
            return False

        endpoint = f"{wp_url.rstrip('/')}/wp-json/wp/v2/posts"

        data = {
            'title': payload['title'],
            'content': payload['content'],
            'status': 'pending',  # HUMAN-IN-THE-LOOP: Never auto-publish
            'excerpt': payload.get('meta_description', ''),
        }

        try:
            logging.info(f"WordPressAdapter: Connecting to {wp_url}...")
            response = requests.post(
                endpoint,
                auth=(username, app_password),
                json=data,
                timeout=20
            )

            if response.status_code in [200, 201]:
                resp_json = response.json()
                post_id = resp_json.get('id')
                self.last_published_url = resp_json.get('link')
                logging.info(f"WordPressAdapter: Draft created (ID: {post_id}) — {self.last_published_url}")

                # Push AEO meta fields (Yoast SEO / RankMath compatible)
                self._push_seo_meta(wp_url, post_id, username, app_password, payload)
                return True
            else:
                logging.error(f"WordPressAdapter: Failed {response.status_code} — {response.text[:300]}")
                return False

        except requests.exceptions.RequestException as e:
            logging.error(f"WordPressAdapter: Network error — {e}")
            return False

    def _push_seo_meta(self, wp_url, post_id, username, app_password, payload):
        """
        Writes Yoast SEO / RankMath meta fields via the post meta endpoint.
        This is what activates the Zero-Click schema in the CMS.
        """
        meta_endpoint = f"{wp_url.rstrip('/')}/wp-json/wp/v2/posts/{post_id}"
        meta_data = {
            "meta": {
                # Yoast SEO fields
                "_yoast_wpseo_metadesc": payload.get('meta_description', ''),
                "_yoast_wpseo_title": payload.get('title', ''),
                # RankMath fields (compatible alongside Yoast)
                "rank_math_description": payload.get('meta_description', ''),
                "rank_math_title": payload.get('title', ''),
            }
        }
        # Inject JSON-LD schema into post content footer if present
        schema = payload.get('schema')
        if schema:
            meta_data["meta"]["_strata_schema_markup"] = schema

        try:
            requests.post(
                meta_endpoint,
                auth=(username, app_password),
                json=meta_data,
                timeout=10
            )
            logging.info(f"WordPressAdapter: AEO meta fields written for post {post_id}.")
        except Exception as e:
            logging.warning(f"WordPressAdapter: Meta write failed (non-critical) — {e}")

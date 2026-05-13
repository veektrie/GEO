import requests
import logging
from .base import BaseAdapter

class WordPressAdapter(BaseAdapter):
    """
    Adapter for the standard WordPress REST API.
    Converts the Headless JSON payload into a WP POST request.
    """
    def deploy(self, payload: dict, credentials: dict) -> bool:
        # 1. Validate Credentials
        wp_url = credentials.get('url')
        username = credentials.get('username')
        app_password = credentials.get('app_password')
        
        if not all([wp_url, username, app_password]):
            logging.error("WordPressAdapter Error: Missing credentials (url, username, app_password required).")
            return False
            
        endpoint = f"{wp_url.rstrip('/')}/wp-json/wp/v2/posts"
        
        # 2. Map Payload to WordPress Schema
        # The router has already converted the raw Markdown into HTML
        data = {
            'title': payload['title'],
            'content': payload['content'], 
            'status': 'publish', # Could be 'draft' if we want a final human review
            'meta': {'schema': payload.get('schema')} # This is where we would inject AEO Schema
        }
        
        # 3. Fire the Request
        try:
            logging.info(f"Connecting to WordPress REST API at {wp_url}...")
            response = requests.post(
                endpoint,
                auth=(username, app_password),
                json=data,
                timeout=15
            )
            
            # 4. Handle Response
            if response.status_code in [200, 201]:
                link = response.json().get('link')
                logging.info(f"Success! Article deployed: {link}")
                return True
            else:
                logging.error(f"WordPress deployment failed: {response.status_code} - {response.text}")
                return False
                
        except requests.exceptions.RequestException as e:
            logging.error(f"Network error during WordPress deployment: {e}")
            return False

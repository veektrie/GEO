import os
import json
import logging
from datetime import datetime, timedelta
import google.oauth2.credentials
import google_auth_oauthlib.flow
from googleapiclient.discovery import build

SCOPES = ['https://www.googleapis.com/auth/webmasters.readonly']

# The credentials should match the engine's public URL in production
REDIRECT_URI = os.getenv("GSC_REDIRECT_URI", "http://localhost:8000/api/tenants/gsc/callback")

# These should be in the environment for the overarching Strata Engine application
GOOGLE_CLIENT_ID = os.getenv("GOOGLE_CLIENT_ID", "")
GOOGLE_CLIENT_SECRET = os.getenv("GOOGLE_CLIENT_SECRET", "")

def get_flow():
    """Build the OAuth2 flow object from env vars instead of a client_secrets file."""
    if not GOOGLE_CLIENT_ID or not GOOGLE_CLIENT_SECRET:
        logging.warning("GSC: GOOGLE_CLIENT_ID or GOOGLE_CLIENT_SECRET is missing. OAuth will fail.")
        
    client_config = {
        "web": {
            "client_id": GOOGLE_CLIENT_ID,
            "project_id": "strata-engine",
            "auth_uri": "https://accounts.google.com/o/oauth2/auth",
            "token_uri": "https://oauth2.googleapis.com/token",
            "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
            "client_secret": GOOGLE_CLIENT_SECRET,
            "redirect_uris": [REDIRECT_URI]
        }
    }
    
    flow = google_auth_oauthlib.flow.Flow.from_client_config(
        client_config,
        scopes=SCOPES
    )
    flow.redirect_uri = REDIRECT_URI
    return flow

def generate_auth_url(tenant_id: str) -> str:
    """Generate the Google OAuth2 authorization URL. State is used to track the tenant."""
    flow = get_flow()
    auth_url, state = flow.authorization_url(
        access_type='offline',
        include_granted_scopes='true',
        prompt='consent',
        state=tenant_id  # Pass tenant_id in state to link it on callback
    )
    return auth_url

def exchange_code(code: str) -> dict:
    """Exchange the authorization code for a credentials dict."""
    flow = get_flow()
    flow.fetch_token(code=code)
    creds = flow.credentials
    return {
        'token': creds.token,
        'refresh_token': creds.refresh_token,
        'token_uri': creds.token_uri,
        'client_id': creds.client_id,
        'client_secret': creds.client_secret,
        'scopes': creds.scopes
    }

def fetch_underperforming_articles(credentials_dict: dict, site_url: str) -> list:
    """
    Fetch articles from GSC that rank in the top 10 but have a CTR below 2%.
    This is the core of the Self-Healing Loop.
    """
    try:
        creds = google.oauth2.credentials.Credentials(**credentials_dict)
        service = build('searchconsole', 'v1', credentials=creds, cache_discovery=False)

        # Look at the last 30 days
        end_date = datetime.now() - timedelta(days=2) # GSC data delay
        start_date = end_date - timedelta(days=30)
        
        request = {
            'startDate': start_date.strftime('%Y-%m-%d'),
            'endDate': end_date.strftime('%Y-%m-%d'),
            'dimensions': ['page'],
            'rowLimit': 500
        }
        
        # We need the exact siteUrl as registered in GSC (e.g. sc-domain:example.com or https://example.com/)
        # We will attempt the direct URL
        response = service.searchanalytics().query(siteUrl=site_url, body=request).execute()
        
        rows = response.get('rows', [])
        
        underperforming = []
        for row in rows:
            url = row['keys'][0]
            clicks = row['clicks']
            impressions = row['impressions']
            ctr = row['ctr']
            position = row['position']
            
            # The Strata Threshold: Rank <= 10 (Page 1) BUT CTR < 0.02 (2%) and statistically significant impressions
            if position <= 10.5 and ctr < 0.02 and impressions > 100:
                underperforming.append({
                    "url": url,
                    "clicks": clicks,
                    "impressions": impressions,
                    "ctr": ctr,
                    "position": position
                })
                
        return underperforming
    except Exception as e:
        logging.error(f"GSC fetch error: {e}")
        return []

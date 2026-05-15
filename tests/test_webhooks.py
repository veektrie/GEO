import pytest
import sys
import os
import hmac
import hashlib
import json
from fastapi.testclient import TestClient

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src"))
from main import app

client = TestClient(app)

def test_paystack_webhook_invalid_signature():
    # Attempt to hit the webhook with an invalid or missing signature
    response = client.post("/webhooks/paystack", json={"event": "charge.success"})
    assert response.status_code == 401
    assert "Missing signature" in response.json()["detail"]

def test_paystack_webhook_valid_signature(mocker):
    # Mock the environment variable for testing
    mocker.patch.dict(os.environ, {"PAYSTACK_SECRET_KEY": "test_secret"})
    
    payload = {"event": "charge.success", "data": {"amount": 500000, "metadata": {"referrer_engine": "strata", "article_id": 1}}}
    payload_bytes = json.dumps(payload).encode("utf-8")
    
    # Generate valid signature
    valid_sig = hmac.new(b"test_secret", payload_bytes, hashlib.sha512).hexdigest()
    
    # Since the DB write would fail without a mocked DB connection, we just ensure it passes auth
    # We will mock get_sqla_engine so it doesn't actually try to write
    mock_engine = mocker.patch("main.get_sqla_engine")
    
    response = client.post(
        "/webhooks/paystack", 
        content=payload_bytes,
        headers={"x-paystack-signature": valid_sig}
    )
    
    assert response.status_code == 200
    assert response.json() == {"status": "success"}

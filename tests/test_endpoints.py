import pytest
import sys
import os
from fastapi.testclient import TestClient
from sqlalchemy import create_engine, text

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src"))
from main import app

client = TestClient(app)

@pytest.fixture
def mock_db(mocker):
    # Create an in-memory SQLite database for testing
    engine = create_engine("sqlite:///:memory:")
    with engine.begin() as conn:
        conn.execute(text("""
            CREATE TABLE entities (
                id INTEGER PRIMARY KEY,
                name TEXT,
                proprietary_facts TEXT
            )
        """))
        conn.execute(text("""
            CREATE TABLE content_briefs (
                id INTEGER PRIMARY KEY,
                primary_entity_id INTEGER,
                title TEXT,
                location TEXT,
                intent TEXT,
                lsi_keywords TEXT,
                information_gain TEXT,
                status TEXT
            )
        """))
        conn.execute(text("INSERT INTO entities (name, proprietary_facts) VALUES ('Tailor', 'Uses wool')"))
        
    mocker.patch("main.get_sqla_engine", return_value=engine)
    mocker.patch("main.get_db_conn", side_effect=lambda: engine.raw_connection())
    return engine


def test_health_check():
    """Health endpoint should always return 200 with status ok."""
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok", "message": "GEO Engine is online"}


def test_generate_strategy_accepted(mocker, mock_db):
    mocker.patch("main.USE_POSTGRES", False)
    """Strategy endpoint should accept the payload and return 200."""
    response = client.post("/api/strategy/generate", json={
        "location": "Abuja",
        "provider": "router-fast"
    })
    assert response.status_code == 200
    body = response.json()
    assert body["status"] == "accepted"
    assert "Abuja" in body["message"]


def test_writer_accepted(mocker, mock_db):
    mocker.patch("main.USE_POSTGRES", False)
    """Writer endpoint should accept the payload and return 200."""
    response = client.post("/api/writer/generate", json={
        "provider": "router-fast"
    })
    assert response.status_code == 200
    body = response.json()
    assert body["status"] == "accepted"


def test_router_accepted(mocker, mock_db):
    mocker.patch("main.USE_POSTGRES", False)
    """Router endpoint should accept the payload and return 200."""
    response = client.post("/api/router/deploy", json={
        "target_cms": "wordpress"
    })
    assert response.status_code == 200
    body = response.json()
    assert body["status"] == "accepted"
    assert "wordpress" in body["message"]

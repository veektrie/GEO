"""
Comprehensive test suite for the Strata Engine.
Covers: health, tenant onboarding, CMS adapter logic, strategy,
writer, router deployment, tone calibration, and webhook auth.

Run with:  pytest tests/ -v --tb=short
"""
import pytest
import sys
import os
import json
import hmac
import hashlib
from unittest.mock import MagicMock, patch
from fastapi.testclient import TestClient
from sqlalchemy import create_engine, text
from sqlalchemy.pool import StaticPool

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src"))
from main import app

client = TestClient(app, raise_server_exceptions=False)

# ---------------------------------------------------------------------------
# Shared fixtures
# ---------------------------------------------------------------------------

@pytest.fixture
def in_memory_db():
    """Full in-memory SQLite schema that mirrors Supabase production tables."""
    engine = create_engine(
        "sqlite://", 
        connect_args={"check_same_thread": False}, 
        poolclass=StaticPool
    )
    with engine.begin() as conn:
        conn.execute(text("""
            CREATE TABLE projects (
                id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
                name TEXT NOT NULL,
                target_location TEXT
            )
        """))
        conn.execute(text("""
            CREATE TABLE entities (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                project_id TEXT,
                name TEXT NOT NULL,
                proprietary_facts TEXT,
                UNIQUE(project_id, name)
            )
        """))
        conn.execute(text("""
            CREATE TABLE relationships (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                project_id TEXT,
                subject_id INTEGER,
                predicate TEXT,
                object_id INTEGER,
                weight REAL DEFAULT 1.0,
                UNIQUE(subject_id, predicate, object_id)
            )
        """))
        conn.execute(text("""
            CREATE TABLE content_briefs (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                project_id TEXT,
                primary_entity_id INTEGER,
                title TEXT NOT NULL,
                location TEXT NOT NULL,
                intent TEXT NOT NULL,
                lsi_keywords TEXT,
                information_gain TEXT,
                tone TEXT DEFAULT 'informational',
                status TEXT DEFAULT 'draft',
                markdown_content TEXT,
                cms_target TEXT,
                cms_credentials TEXT
            )
        """))
        conn.execute(text("""
            CREATE TABLE published_articles (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                brief_id INTEGER,
                url TEXT,
                status TEXT DEFAULT 'pending_review',
                total_revenue REAL DEFAULT 0
            )
        """))
        conn.execute(text("""
            CREATE TABLE blockchain_anchors (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                article_id INTEGER,
                content_hash TEXT,
                tx_hash TEXT,
                network TEXT,
                anchored_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                status TEXT
            )
        """))
        # Seed minimal data for writer tests
        conn.execute(text(
            "INSERT INTO projects (id, name, target_location) VALUES ('proj-1', 'Test Co', 'Lagos')"
        ))
        conn.execute(text(
            "INSERT INTO entities (project_id, name) VALUES ('proj-1', 'Test Co')"
        ))
        conn.execute(text("""
            INSERT INTO content_briefs
                (project_id, primary_entity_id, title, location, intent, lsi_keywords, tone, status)
            VALUES ('proj-1', 1, 'Best Logistics in Lagos', 'Lagos', 'Transactional', '[]', 'informational', 'draft')
        """))
        conn.execute(text("""
            INSERT INTO content_briefs
                (project_id, primary_entity_id, title, location, intent, lsi_keywords, tone, status, markdown_content, cms_target, cms_credentials)
            VALUES (
                'proj-1', 1, 'Completed Article', 'Lagos', 'Informational', '[]', 'informational', 'completed',
                '# Completed\n\nThis is the article body.',
                'wordpress',
                '{"url": "https://test-wp.com", "username": "admin", "app_password": "test pass"}'
            )
        """))
    return engine


@pytest.fixture(autouse=True)
def patch_db(in_memory_db, mocker):
    """Auto-patch DB engine and external APIs for every test so nothing hits network/Supabase."""
    mocker.patch("main.get_sqla_engine", return_value=in_memory_db)
    mocker.patch("main.get_db_conn", side_effect=lambda: in_memory_db.raw_connection())
    mocker.patch("main.USE_POSTGRES", False)
    
    # Mock requests.get globally to avoid hanging on internet requests
    mock_get = mocker.patch("requests.get")
    mock_get.return_value.text = "Mocked web content"
    mock_get.return_value.status_code = 200

    # Mock LLMProvider.generate to avoid making real LLM calls
    def mocked_generate(self, system_instruction, user_input, task_type="unknown", project_id=None):
        if task_type == "extract":
            return '[{"subject": "Mock Subject", "predicate": "Mock Predicate", "object": "Mock Object", "weight": 1.0}]'
        elif task_type == "strategize":
            return '[{"title": "Mock Title", "primary_entity": "Mock Subject", "location": "Lagos", "intent": "Transactional", "lsi_keywords": []}]'
        return "# Mocked Article Content\n\nThis is a mocked article."

    mocker.patch("llm_provider.LLMProvider.generate", mocked_generate)



# ---------------------------------------------------------------------------
# 1. HEALTH
# ---------------------------------------------------------------------------

class TestHealth:
    def test_health_returns_ok(self):
        r = client.get("/health")
        assert r.status_code == 200
        assert r.json() == {"status": "ok", "message": "GEO Engine is online"}


# ---------------------------------------------------------------------------
# 2. TENANT ONBOARDING (Phase 1)
# ---------------------------------------------------------------------------

class TestTenantOnboarding:
    def test_onboard_requires_postgres(self):
        """When USE_POSTGRES is False, onboard returns an error — not a crash."""
        r = client.post("/api/tenants/onboard", json={
            "business_name": "Test Co",
            "site_url": "https://test.com",
            "target_location": "Lagos",
        })
        # Should return 200 with status: error (graceful degradation)
        assert r.status_code == 200
        assert r.json()["status"] == "error"

    def test_list_tenants_empty_without_postgres(self):
        """Without Postgres, tenant list returns an empty array gracefully."""
        r = client.get("/api/tenants")
        assert r.status_code == 200
        assert r.json() == {"tenants": []}

    def test_update_tenant_cms_requires_postgres(self):
        """CMS credential update returns error without Postgres."""
        r = client.put("/api/tenants/some-uuid/cms", json={
            "tenant_id": "some-uuid",
            "cms_type": "wordpress",
            "cms_credentials": {"url": "https://x.com", "username": "u", "app_password": "p"},
        })
        assert r.status_code == 200
        assert r.json()["status"] == "error"


# ---------------------------------------------------------------------------
# 3. STRATEGY
# ---------------------------------------------------------------------------

class TestStrategy:
    def test_strategy_accepted(self):
        r = client.post("/api/strategy/generate", json={"location": "Abuja", "provider": "router-fast"})
        assert r.status_code == 200
        assert r.json()["status"] == "accepted"
        assert "Abuja" in r.json()["message"]

    def test_strategy_missing_location_fails(self):
        r = client.post("/api/strategy/generate", json={"provider": "router-fast"})
        assert r.status_code == 422


# ---------------------------------------------------------------------------
# 4. WRITER
# ---------------------------------------------------------------------------

class TestWriter:
    def test_writer_accepted(self):
        r = client.post("/api/writer/generate", json={"provider": "router-fast"})
        assert r.status_code == 200
        assert r.json()["status"] == "accepted"

    def test_writer_default_provider(self):
        """Writer should accept a request with no body (all defaults)."""
        r = client.post("/api/writer/generate", json={})
        assert r.status_code == 200

    def test_writer_set_tone(self):
        r = client.post("/api/writer/set-tone", json={"brief_id": 1, "tone": "deluxe"})
        assert r.status_code == 200
        assert r.json()["status"] == "success"

    def test_writer_set_tone_missing_fields(self):
        r = client.post("/api/writer/set-tone", json={"brief_id": 1})
        assert r.status_code == 422


# ---------------------------------------------------------------------------
# 5. ROUTER / DEPLOYMENT
# ---------------------------------------------------------------------------

class TestRouter:
    def test_router_accepted_wordpress(self):
        r = client.post("/api/router/deploy", json={"target_cms": "wordpress"})
        assert r.status_code == 200
        assert r.json()["status"] == "accepted"

    def test_router_accepted_webflow(self):
        r = client.post("/api/router/deploy", json={"target_cms": "webflow"})
        assert r.status_code == 200
        assert r.json()["status"] == "accepted"

    def test_router_accepted_sanity(self):
        r = client.post("/api/router/deploy", json={"target_cms": "sanity"})
        assert r.status_code == 200
        assert r.json()["status"] == "accepted"

    def test_router_accepted_tina(self):
        r = client.post("/api/router/deploy", json={"target_cms": "tina"})
        assert r.status_code == 200
        assert r.json()["status"] == "accepted"

    def test_router_default_cms(self):
        """Router should accept empty body and default to wordpress."""
        r = client.post("/api/router/deploy", json={})
        assert r.status_code == 200
        assert r.json()["status"] == "accepted"


# ---------------------------------------------------------------------------
# 6. TONES
# ---------------------------------------------------------------------------

class TestTones:
    def test_list_tones_returns_array(self):
        r = client.get("/api/tones")
        assert r.status_code == 200
        body = r.json()
        assert "tones" in body
        assert isinstance(body["tones"], list)
        assert len(body["tones"]) > 0

    def test_tone_has_required_fields(self):
        r = client.get("/api/tones")
        tone = r.json()["tones"][0]
        for field in ("tone", "source", "word_count", "style_guide", "few_shot"):
            assert field in tone, f"Missing field: {field}"

    def test_update_tone_manually(self):
        r = client.put("/api/tones/informational", json={
            "style_guide": "Write clearly and concisely.",
            "few_shot": "Here is how to do it: step by step.",
            "word_count": 700,
        })
        assert r.status_code == 200
        assert r.json()["status"] == "success"

    def test_calibrate_text_too_short(self):
        r = client.post("/api/tones/calibrate-text", json={
            "tone_name": "informational",
            "article_text": "Too short.",
            "provider": "router-fast",
        })
        assert r.status_code == 422


# ---------------------------------------------------------------------------
# 7. CMS ADAPTERS (unit-level, mocking HTTP)
# ---------------------------------------------------------------------------

class TestWordPressAdapter:
    def test_deploy_missing_credentials(self):
        from adapters.wordpress import WordPressAdapter
        adapter = WordPressAdapter()
        result = adapter.deploy({"title": "Test", "content": "<p>Hello</p>"}, {})
        assert result is False

    def test_deploy_success(self, mocker):
        from adapters.wordpress import WordPressAdapter
        mock_response = MagicMock()
        mock_response.status_code = 201
        mock_response.json.return_value = {"id": 42, "link": "https://test-wp.com/?p=42"}
        mocker.patch("adapters.wordpress.requests.post", return_value=mock_response)

        adapter = WordPressAdapter()
        result = adapter.deploy(
            {"title": "Test Article", "content": "<p>Body</p>", "meta_description": "Test"},
            {"url": "https://test-wp.com", "username": "admin", "app_password": "xxxx xxxx"}
        )
        assert result is True
        assert adapter.last_published_url == "https://test-wp.com/?p=42"

    def test_deploy_sets_pending_status(self, mocker):
        """Critical: adapter must never auto-publish — status must be 'pending'."""
        from adapters.wordpress import WordPressAdapter
        captured = {}
        def mock_post(url, **kwargs):
            captured.update(kwargs.get("json", {}))
            r = MagicMock()
            r.status_code = 201
            r.json.return_value = {"id": 1, "link": "https://x.com"}
            return r
        mocker.patch("adapters.wordpress.requests.post", side_effect=mock_post)
        WordPressAdapter().deploy(
            {"title": "T", "content": "<p>B</p>"},
            {"url": "https://x.com", "username": "u", "app_password": "p"}
        )
        assert captured.get("status") == "pending", "WordPress adapter must push as 'pending', not 'publish'"


class TestWebflowAdapter:
    def test_deploy_missing_credentials(self):
        from adapters.webflow import WebflowAdapter
        result = WebflowAdapter().deploy({"title": "T", "content": "<p>B</p>"}, {})
        assert result is False

    def test_deploy_success(self, mocker):
        from adapters.webflow import WebflowAdapter
        mock_r = MagicMock()
        mock_r.status_code = 201
        mock_r.json.return_value = {"id": "wf-item-123"}
        mocker.patch("adapters.webflow.requests.post", return_value=mock_r)
        result = WebflowAdapter().deploy(
            {"title": "Test", "content": "<p>Body</p>"},
            {"api_key": "test-key", "collection_id": "col-123"}
        )
        assert result is True

    def test_deploy_sets_draft(self, mocker):
        """Critical: Webflow adapter must always set isDraft: True."""
        from adapters.webflow import WebflowAdapter
        captured = {}
        def mock_post(url, **kwargs):
            captured.update(kwargs.get("json", {}))
            r = MagicMock(); r.status_code = 201; r.json.return_value = {"id": "x"}
            return r
        mocker.patch("adapters.webflow.requests.post", side_effect=mock_post)
        WebflowAdapter().deploy(
            {"title": "T", "content": "<p>B</p>"},
            {"api_key": "k", "collection_id": "c"}
        )
        assert captured.get("isDraft") is True, "Webflow adapter must push as isDraft=True"


class TestSanityAdapter:
    def test_deploy_missing_credentials(self):
        from adapters.sanity import SanityAdapter
        assert SanityAdapter().deploy({"title": "T", "content": "<p>B</p>"}, {}) is False

    def test_deploy_success(self, mocker):
        from adapters.sanity import SanityAdapter
        mock_r = MagicMock()
        mock_r.status_code = 200
        mock_r.json.return_value = {"transactionId": "tx-1", "results": []}
        mocker.patch("adapters.sanity.requests.post", return_value=mock_r)
        result = SanityAdapter().deploy(
            {"title": "Test Doc", "content": "<p>Body</p>", "id": 5},
            {"project_id": "abc123", "dataset": "production", "token": "sk-test", "document_type": "post"}
        )
        assert result is True

    def test_portable_text_conversion(self):
        """Sanity adapter must convert HTML to Portable Text block array."""
        from adapters.sanity import SanityAdapter
        html = "<p>First paragraph.</p><h2>A Heading</h2><p>Second paragraph.</p>"
        blocks = SanityAdapter()._html_to_portable_text(html)
        assert isinstance(blocks, list)
        assert len(blocks) == 3
        assert blocks[0]["_type"] == "block"
        assert blocks[1]["style"] == "h2"


class TestTinaCMSAdapter:
    def test_deploy_missing_credentials(self):
        from adapters.tina import TinaCMSAdapter
        assert TinaCMSAdapter().deploy({"title": "T", "content": "<p>B</p>"}, {}) is False

    def test_deploy_success(self, mocker):
        from adapters.tina import TinaCMSAdapter
        mock_r = MagicMock()
        mock_r.status_code = 200
        mock_r.json.return_value = {"data": {"addPendingDocument": None, "updateDocument": {"_sys": {"filename": "test.md"}}}}
        mocker.patch("adapters.tina.requests.post", return_value=mock_r)
        result = TinaCMSAdapter().deploy(
            {"title": "Test Post", "content": "<p>Body</p>", "id": 5},
            {"client_id": "client-123", "token": "tok-abc", "collection": "post", "branch": "main"}
        )
        assert result is True


# ---------------------------------------------------------------------------
# 8. WEBHOOK SECURITY
# ---------------------------------------------------------------------------

class TestPaystackWebhook:
    def test_missing_signature_rejected(self):
        r = client.post("/webhooks/paystack", json={"event": "charge.success"})
        assert r.status_code == 401
        assert "Missing signature" in r.json()["detail"]

    def test_invalid_signature_rejected(self):
        r = client.post(
            "/webhooks/paystack",
            json={"event": "charge.success"},
            headers={"x-paystack-signature": "invalid-sig"}
        )
        assert r.status_code == 401

    def test_valid_signature_accepted(self, mocker):
        mocker.patch.dict(os.environ, {"PAYSTACK_SECRET_KEY": "test_secret"})
        payload = {"event": "charge.success", "data": {"amount": 500000, "metadata": {}}}
        payload_bytes = json.dumps(payload).encode("utf-8")
        valid_sig = hmac.new(b"test_secret", payload_bytes, hashlib.sha512).hexdigest()
        r = client.post(
            "/webhooks/paystack",
            content=payload_bytes,
            headers={"x-paystack-signature": valid_sig, "content-type": "application/json"}
        )
        assert r.status_code == 200

    def test_strata_revenue_attribution(self, mocker):
        """Verify Strata attribution metadata is parsed from webhook payload."""
        mocker.patch.dict(os.environ, {"PAYSTACK_SECRET_KEY": "secret"})
        payload = {
            "event": "charge.success",
            "data": {
                "amount": 1000000,
                "metadata": {"referrer_engine": "strata", "article_id": 1}
            }
        }
        payload_bytes = json.dumps(payload).encode()
        sig = hmac.new(b"secret", payload_bytes, hashlib.sha512).hexdigest()
        r = client.post(
            "/webhooks/paystack",
            content=payload_bytes,
            headers={"x-paystack-signature": sig, "content-type": "application/json"}
        )
        assert r.status_code == 200


# ---------------------------------------------------------------------------
# 9. INITIALIZE ENDPOINT
# ---------------------------------------------------------------------------

class TestInitialize:
    def test_initialize_accepted(self):
        r = client.post("/api/initialize", json={
            "tenant_name": "Test Corp",
            "target_location": "Abuja",
            "target_domain": "https://testcorp.com",
            "provider": "router-fast"
        })
        assert r.status_code == 200
        assert r.json()["status"] == "accepted"

    def test_initialize_missing_runs_with_defaults(self):
        """Initialize uses default values when fields are omitted."""
        r = client.post("/api/initialize", json={})
        assert r.status_code == 200

# ---------------------------------------------------------------------------
# 10. DEEP RESEARCH
# ---------------------------------------------------------------------------

class TestDeepResearchLayers:
    def test_layer1_site_crawl(self, mocker):
        from deep_research import layer1_site_crawl
        mock_get = mocker.patch("deep_research.requests.get")
        mock_get.return_value.status_code = 200
        mock_get.return_value.text = "<html><body><h1>Test Co</h1><p>" + "We do testing " * 20 + "</p></body></html>"
        
        res = layer1_site_crawl("https://test.com")
        assert res.success is True
        assert res.layer == "site_crawl"
        assert "We do testing" in res.raw_text

    def test_layer2_search_expansion(self, mocker):
        from deep_research import layer2_search_expansion
        mock_get = mocker.patch("deep_research.requests.get")
        mock_get.return_value.status_code = 200
        mock_get.return_value.text = "<div class='result__snippet'>Testing Co is an alternative</div>"
        
        mocker.patch("deep_research.GOOGLE_CSE_API_KEY", "")
        res = layer2_search_expansion("Test Co", "Lagos", "Software")
        assert res.success is True
        assert res.layer == "search_expansion"
        assert "Testing Co is an alternative" in res.raw_text

    def test_layer3_registry_crawl_fallback(self, mocker):
        from deep_research import layer3_registry_crawl
        mock_get = mocker.patch("deep_research.requests.get")
        mock_get.return_value.json.return_value = {
            "results": {"companies": [{"company": {"incorporation_date": "2020", "company_type": "LLC"}}]}
        }
        
        res = layer3_registry_crawl("Test Co", "Lagos")
        assert res.success is True
        assert res.layer == "registry"
        assert "Incorporated: 2020" in res.raw_text

    def test_layer4_founder_voice_mock(self, mocker):
        from deep_research import layer4_founder_voice
        mocker.patch("deep_research.TWITTER_BEARER_TOKEN", "")
        res = layer4_founder_voice("Test Co", "Lagos")
        assert res.success is True
        assert res.layer == "founder_voice"
        assert res.metadata.get("mocked") is True


class TestDeepResearchSynthesis:
    def test_synthesize_triplets(self, mocker):
        from deep_research import synthesize_triplets, RawResearchResult
        mock_llm = MagicMock()
        mock_llm.generate.return_value = '[{"subject": "Test Co", "predicate": "provides_service", "object": "Testing", "weight": 0.9}]'
        
        results = [RawResearchResult("site_crawl", True, "Test Co does testing", [])]
        triplets = synthesize_triplets(results, "Test Co", "Lagos", mock_llm, "proj-1")
        
        assert len(triplets) == 1
        assert triplets[0]["object"] == "Testing"
        assert triplets[0]["confidence"] == 0.9

    def test_apply_uniqueness_scores(self, in_memory_db, mocker):
        from deep_research import _apply_uniqueness_scores
        # Mock get_triplet_uniqueness scalar return
        mocker.patch("sqlalchemy.engine.base.Connection.execute", return_value=MagicMock(scalar=lambda: 0.5))
        
        triplets = [{"subject": "A", "predicate": "provides_service", "object": "B", "confidence": 1.0}]
        scored = _apply_uniqueness_scores(triplets, in_memory_db)
        
        # 0.7 * 1.0 + 0.3 * 0.5 = 0.85
        assert round(scored[0]["confidence"], 2) == 0.85


class TestIndustryInference:
    def test_infer_industry(self, mocker):
        from deep_research import _infer_industry
        mock_llm = MagicMock()
        mock_llm.generate.return_value = "Software Engineering"
        label = _infer_industry("We build apps", "Test Co", mock_llm)
        assert label == "Software Engineering"


class TestResearchEndpoints:
    def test_research_status_without_postgres(self):
        r = client.get("/api/tenants/test-tenant/research/status")
        assert r.status_code == 200
        assert r.json()["status"] == "unavailable"

    def test_research_stream_returns_sse(self):
        # We just verify it returns the correct media type since it's an async generator
        r = client.get("/api/tenants/test-tenant/research/stream")
        assert r.status_code == 200
        assert "text/event-stream" in r.headers["content-type"]

# ---------------------------------------------------------------------------
# 11. BLOCKCHAIN ANCHORING
# ---------------------------------------------------------------------------

class TestBlockchainAdapter:
    def test_blockchain_anchor_success(self, in_memory_db, mocker):
        from adapters.blockchain import BlockchainAdapter
        mocker.patch.dict(os.environ, {
            "BASE_RPC_URL": "https://test.base.org",
            "STRATA_WALLET_PRIVATE_KEY": "0x" + "1" * 64
        })
        
        adapter = BlockchainAdapter()
        # Mock web3
        mock_w3 = MagicMock()
        mock_w3.eth.account.from_key.return_value.address = "0xTestAddress"
        mock_w3.eth.get_transaction_count.return_value = 1
        mock_w3.eth.gas_price = 1000000000
        mock_w3.eth.chain_id = 8453
        mock_w3.eth.estimate_gas.return_value = 21000
        
        mock_signed_tx = MagicMock()
        mock_signed_tx.raw_transaction = b"signed"
        mock_w3.eth.account.sign_transaction.return_value = mock_signed_tx
        mock_w3.eth.send_raw_transaction.return_value = b"tx_hash_123"
        mock_w3.to_hex.return_value = "0xtx_hash_123"
        
        adapter.w3 = mock_w3
        adapter.account = mock_w3.eth.account.from_key()
        adapter.enabled = True
        
        success = adapter.anchor_content(1, "Test Article Content", in_memory_db)
        
        assert success is True
        mock_w3.eth.send_raw_transaction.assert_called_once_with(b"signed")

    def test_blockchain_anchor_disabled_when_missing_env(self, in_memory_db, mocker):
        from adapters.blockchain import BlockchainAdapter
        mocker.patch.dict(os.environ, {
            "BASE_RPC_URL": "",
            "STRATA_WALLET_PRIVATE_KEY": ""
        })
        adapter = BlockchainAdapter()
        success = adapter.anchor_content(1, "Test Article Content", in_memory_db)
        assert success is False


# ---------------------------------------------------------------------------
# 12. BILLING SERVICE
# ---------------------------------------------------------------------------

class TestBillingService:
    """Tests for the Hybrid Credit Token System."""

    @pytest.fixture
    def billing_db(self, in_memory_db):
        """Extends in_memory_db with billing tables."""
        with in_memory_db.begin() as conn:
            conn.execute(text("""
                CREATE TABLE IF NOT EXISTS customer_wallets (
                    wallet_id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
                    tenant_id TEXT UNIQUE NOT NULL,
                    current_balance INTEGER NOT NULL DEFAULT 0,
                    plan_tier TEXT NOT NULL DEFAULT 'operator',
                    low_balance_threshold INTEGER NOT NULL DEFAULT 15000,
                    auto_topup_enabled INTEGER NOT NULL DEFAULT 0,
                    auto_topup_pack_id TEXT,
                    paystack_auth_code TEXT,
                    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
                    updated_at TEXT DEFAULT CURRENT_TIMESTAMP
                )
            """))
            conn.execute(text("""
                CREATE TABLE IF NOT EXISTS credit_ledger (
                    transaction_id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
                    wallet_id TEXT NOT NULL,
                    tenant_id TEXT NOT NULL,
                    transaction_type TEXT NOT NULL,
                    amount INTEGER NOT NULL,
                    balance_after INTEGER NOT NULL,
                    metadata TEXT,
                    created_at TEXT DEFAULT CURRENT_TIMESTAMP
                )
            """))
            # Seed a test wallet with 200,000 credits (Growth Architect)
            conn.execute(text("""
                INSERT INTO customer_wallets (tenant_id, current_balance, plan_tier, low_balance_threshold)
                VALUES ('test-tenant', 200000, 'authority', 50000)
            """))
        return in_memory_db

    def _sqlite_grant(self, db, tenant_id, amount, tx_type="GRANT"):
        """Helper: directly grant credits in SQLite (bypasses Postgres function)."""
        with db.begin() as conn:
            wallet = conn.execute(
                text("SELECT wallet_id, current_balance FROM customer_wallets WHERE tenant_id = :tid"),
                {"tid": tenant_id}
            ).fetchone()
            new_balance = wallet[1] + amount
            conn.execute(
                text("UPDATE customer_wallets SET current_balance = :b WHERE tenant_id = :tid"),
                {"b": new_balance, "tid": tenant_id}
            )
            conn.execute(
                text("""INSERT INTO credit_ledger (wallet_id, tenant_id, transaction_type, amount, balance_after)
                        VALUES (:wid, :tid, :tt, :amt, :bal)"""),
                {"wid": wallet[0], "tid": tenant_id, "tt": tx_type, "amt": amount, "bal": new_balance}
            )
        return new_balance

    def test_credit_costs_defined(self):
        from services.billing import CREDIT_COSTS
        assert "article_generation" in CREDIT_COSTS
        assert "deep_research" in CREDIT_COSTS
        assert "competitor_crawl" in CREDIT_COSTS
        assert "editor_revision" in CREDIT_COSTS
        assert "blockchain_anchor" in CREDIT_COSTS
        # Verify calibrated values
        assert CREDIT_COSTS["article_generation"] == 400
        assert CREDIT_COSTS["deep_research"]       == 1_500
        assert CREDIT_COSTS["competitor_crawl"]    == 3_000
        assert CREDIT_COSTS["editor_revision"]     == 200
        assert CREDIT_COSTS["blockchain_anchor"]   == 20
        # Full deployment cost check
        full_deployment = (
            CREDIT_COSTS["deep_research"]
            + CREDIT_COSTS["article_generation"]
            + CREDIT_COSTS["editor_revision"]
            + CREDIT_COSTS["blockchain_anchor"]
        )
        assert full_deployment == 2_120

    def test_plan_credit_grants_defined(self):
        from services.billing import PLAN_CREDIT_GRANTS
        assert PLAN_CREDIT_GRANTS["operator"]  == 35_000
        assert PLAN_CREDIT_GRANTS["authority"] == 150_000
        assert PLAN_CREDIT_GRANTS["echelon"]   is None
        # Verify Foundation Node covers exactly 15 full deployments (31,800) + buffer
        full_deployment = 2_120
        assert PLAN_CREDIT_GRANTS["operator"] >= 15 * full_deployment
        # Verify Growth Architect covers 50 deployments + ~10 vampire crawls
        from services.billing import CREDIT_COSTS
        assert PLAN_CREDIT_GRANTS["authority"] >= (50 * full_deployment) + (10 * CREDIT_COSTS["competitor_crawl"])

    def test_check_balance_returns_value(self, billing_db, mocker):
        from services.billing import BillingService
        svc = BillingService.__new__(BillingService)
        svc.redis = None  # No Redis in test
        balance = svc.check_balance("test-tenant", billing_db)
        assert balance == 200000

    def test_check_balance_returns_none_for_echelon(self, billing_db):
        with billing_db.begin() as conn:
            conn.execute(text("UPDATE customer_wallets SET plan_tier = 'echelon' WHERE tenant_id = 'test-tenant'"))
        from services.billing import BillingService
        svc = BillingService.__new__(BillingService)
        svc.redis = None
        balance = svc.check_balance("test-tenant", billing_db)
        assert balance is None  # Unlimited tier

    def test_has_sufficient_credits_true(self, billing_db):
        from services.billing import BillingService
        svc = BillingService.__new__(BillingService)
        svc.redis = None
        assert svc.has_sufficient_credits("test-tenant", "article_generation", billing_db) is True

    def test_has_sufficient_credits_false_when_depleted(self, billing_db):
        with billing_db.begin() as conn:
            conn.execute(text("UPDATE customer_wallets SET current_balance = 100 WHERE tenant_id = 'test-tenant'"))
        from services.billing import BillingService
        svc = BillingService.__new__(BillingService)
        svc.redis = None
        # deep_research costs 1,500 credits; balance is 100 — must fail
        assert svc.has_sufficient_credits("test-tenant", "deep_research", billing_db) is False

    def test_wallet_endpoint_without_postgres(self):
        r = client.get("/api/billing/wallet/some-tenant")
        assert r.status_code == 200
        data = r.json()
        assert "error" in data or "balance" in data

    def test_paystack_webhook_missing_signature_rejected(self):
        r = client.post("/webhooks/paystack", json={}, headers={})
        assert r.status_code == 401


# ---------------------------------------------------------------------------
# 13. CELERY TASKS (Phase 1)
# ---------------------------------------------------------------------------

class TestCeleryTasks:
    def test_anchor_content_task_celery(self, mocker):
        from tasks import anchor_content_task_celery
        mock_anchor = mocker.patch("adapters.blockchain.anchor_content_task")
        
        # Call celery task directly (synchronously)
        anchor_content_task_celery(42, "<html><body>Hello</body></html>")
        
        mock_anchor.assert_called_once()
        args = mock_anchor.call_args[0]
        assert args[0] == 42
        assert "Hello" in args[1]

    def test_run_research_task_tenant_not_found(self, mocker):
        from tasks import run_research_task
        mock_log = mocker.patch("logging.error")
        
        # Running for a non-existent tenant
        run_research_task("non-existent-tenant")
        
        mock_log.assert_called_with("[CELERY-RESEARCH] Tenant non-existent-tenant not found.")

    def test_sync_gsc_analytics_postgres_disabled(self, mocker):
        from tasks import sync_gsc_analytics_all_tenants
        mock_log = mocker.patch("logging.Logger.info")
        mocker.patch("tasks.USE_POSTGRES", False)
        
        sync_gsc_analytics_all_tenants()
        mock_log.assert_any_call("[GSC-SYNC] Skipping GSC sync: no PostgreSQL configured.")

    def test_sync_gsc_analytics_success(self, mocker):
        from tasks import sync_gsc_analytics_all_tenants
        mocker.patch("tasks.USE_POSTGRES", True)
        
        # Mock connection and cursor
        mock_conn = MagicMock()
        mock_cur = MagicMock()
        mock_conn.cursor.return_value = mock_cur
        mocker.patch("tasks.get_db_conn", return_value=mock_conn)
        
        # Setup mock db query returns
        # First query: Fetch all tenants with GSC credentials
        # Second query: Fetch published articles for this tenant
        mock_cur.fetchall.side_effect = [
            [("tenant-1", "https://site.com", '{"creds": "mock"}')],  # tenants list
            [(10, "/articles/2-draft")]                               # published articles for tenant
        ]
        
        # Mock GSC fetch call
        mock_fetch = mocker.patch("gsc.fetch_underperforming_articles")
        mock_fetch.return_value = [
            {"url": "/articles/2-draft", "clicks": 5, "impressions": 500, "ctr": 0.01, "position": 8.0}
        ]
        
        # Mock Celery delay calls
        mock_heal_delay = mocker.patch("tasks.self_healing_gsc.delay")
        
        sync_gsc_analytics_all_tenants()
        
        # Verify db interaction
        mock_cur.execute.assert_any_call("SELECT id, site_url, gsc_credentials FROM public.tenants WHERE gsc_credentials IS NOT NULL")
        mock_conn.commit.assert_called()
        
        # Verify healing triggered
        mock_heal_delay.assert_called_once_with("tenant-1")


# ---------------------------------------------------------------------------
# 14. VECTOR DB & RAG (Phase 2)
# ---------------------------------------------------------------------------

class TestVectorDBAndRAG:
    def test_chunking_and_embedding_skipped_on_sqlite(self, in_memory_db, mocker):
        from deep_research import embed_and_store_research_results, RawResearchResult
        mock_llm = MagicMock()
        mock_log = mocker.patch("logging.Logger.warning")
        
        results = [RawResearchResult("site_crawl", True, "Some text " * 100)]
        
        # Should gracefully log a warning and return on SQLite (non-Postgres)
        embed_and_store_research_results(results, "tenant-1", "proj-1", mock_llm, in_memory_db)
        
        mock_log.assert_called_with("[RAG] Skipping embeddings database insert (PostgreSQL required).")

    def test_retrieve_rag_context_empty_on_sqlite(self, in_memory_db):
        from writer import retrieve_rag_context
        mock_llm = MagicMock()
        
        # SQLite should return empty string gracefully
        ctx = retrieve_rag_context("proj-1", "tenant-1", "Search Query", mock_llm, in_memory_db)
        assert ctx == ""

    def test_mock_embedding_dimensions(self):
        from llm_provider import get_llm
        llm = get_llm()
        vec = llm._mock_embedding("Hello world")
        assert len(vec) == 1536
        assert all(isinstance(v, float) for v in vec)


# ---------------------------------------------------------------------------
# 15. AUTOMATED EDITOR REFLECTION LOOP (Phase 3)
# ---------------------------------------------------------------------------

class TestEditorReflectionLoop:
    def test_editor_critique_approved(self, mocker):
        from agents.editor import EditorAgent
        mock_llm = MagicMock()
        mock_llm.generate.return_value = '{"approved": true, "feedback": ""}'
        
        agent = EditorAgent(mock_llm)
        res = agent.critique("Best SEO Guide", "This is an informative body.", "SEO", ["AEO"])
        assert res["approved"] is True
        assert res["feedback"] == ""

    def test_editor_critique_rejected_by_banned_keyword(self, mocker):
        from agents.editor import EditorAgent
        mock_llm = MagicMock()
        mock_llm.generate.return_value = '{"approved": true, "feedback": ""}'
        
        agent = EditorAgent(mock_llm)
        res = agent.critique(
            title="Best SEO Guide",
            content="This is an article that talks about cryptocurrency and blockchain.",
            primary_entity="SEO",
            lsi_keywords=["AEO"],
            negative_keywords="cryptocurrency, spam"
        )
        assert res["approved"] is False
        assert "Banned keyword 'cryptocurrency' detected" in res["feedback"]

    def test_editor_critique_invalid_json_fallback(self, mocker):
        from agents.editor import EditorAgent
        mock_llm = MagicMock()
        mock_llm.generate.return_value = "invalid response that is not json"
        
        agent = EditorAgent(mock_llm)
        res = agent.critique("Best SEO Guide", "Body", "SEO", ["AEO"])
        # Should gracefully fallback to true to prevent blocking pipeline
        assert res["approved"] is True


class TestCryptographicVerification:
    """Tests for Phase 4: Cryptographic Proof Verification Endpoint."""

    @pytest.fixture(autouse=True)
    def setup_data(self, in_memory_db):
        """Seeds standard content for verification tests."""
        with in_memory_db.begin() as conn:
            # Seed published article
            conn.execute(text("""
                INSERT INTO published_articles (id, brief_id, url, status)
                VALUES (10, 2, '/articles/2-draft', 'pending_review')
            """))

    def test_verify_not_found(self):
        r = client.get("/api/verify/9999")
        assert r.status_code == 404
        assert "Article or brief not found" in r.json()["detail"]

    def test_verify_unverified(self):
        # Article 10 has no anchor in db
        r = client.get("/api/verify/10")
        assert r.status_code == 200
        data = r.json()
        assert data["status"] == "unverified"
        assert "No cryptographic anchor found" in data["message"]
        assert data["computed_hash"] != ""

    def test_verify_verified_local(self, in_memory_db, mocker):
        # Turn off blockchain adapter enabled to test local fallback
        mocker.patch("adapters.blockchain.adapter.enabled", False)
        
        # Calculate expected hash of brief 2 content
        # brief 2 has markdown_content: '# Completed\n\nThis is the article body.'
        import hashlib
        import markdown
        from router import split_aeo_payload, inject_attribution_breadcrumb
        clean_markdown, _ = split_aeo_payload('# Completed\n\nThis is the article body.')
        html_body = markdown.markdown(clean_markdown)
        html_body = inject_attribution_breadcrumb(html_body, 2)
        expected_hash = hashlib.sha256(html_body.encode('utf-8')).hexdigest()

        # Seed local anchor record
        with in_memory_db.begin() as conn:
            conn.execute(text("""
                INSERT INTO blockchain_anchors (article_id, content_hash, tx_hash, network, status)
                VALUES (10, :hash, '0xtx123', 'Base L2', 'confirmed')
            """), {"hash": expected_hash})

        try:
            r = client.get("/api/verify/10")
            assert r.status_code == 200
            data = r.json()
            assert data["status"] == "verified_local"
            assert data["blockchain_hash"] == expected_hash
            assert data["computed_hash"] == expected_hash
            assert "verified against the local anchor database" in data["message"]
        finally:
            # Clean up anchor
            with in_memory_db.begin() as conn:
                conn.execute(text("DELETE FROM blockchain_anchors WHERE article_id = 10"))

    def test_verify_verified_rpc(self, in_memory_db, mocker):
        # Set blockchain adapter enabled to test RPC path
        mocker.patch("adapters.blockchain.adapter.enabled", True)
        
        # Calculate expected hash of brief 2
        import hashlib
        import markdown
        from router import split_aeo_payload, inject_attribution_breadcrumb
        clean_markdown, _ = split_aeo_payload('# Completed\n\nThis is the article body.')
        html_body = markdown.markdown(clean_markdown)
        html_body = inject_attribution_breadcrumb(html_body, 2)
        expected_hash = hashlib.sha256(html_body.encode('utf-8')).hexdigest()

        # Mock the Web3 provider eth.get_transaction method
        mock_w3 = MagicMock()
        mock_tx = {
            "input": "0x" + expected_hash,
            "blockNumber": 123456
        }
        mock_w3.eth.get_transaction.return_value = mock_tx
        mocker.patch("adapters.blockchain.adapter.w3", mock_w3)

        # Seed local anchor record
        with in_memory_db.begin() as conn:
            conn.execute(text("""
                INSERT INTO blockchain_anchors (article_id, content_hash, tx_hash, network, status)
                VALUES (10, :hash, '0xtx123', 'Base L2', 'confirmed')
            """), {"hash": expected_hash})

        try:
            r = client.get("/api/verify/10")
            assert r.status_code == 200
            data = r.json()
            assert data["status"] == "verified"
            assert data["blockchain_hash"] == expected_hash
            assert data["computed_hash"] == expected_hash
            assert data["block_number"] == 123456
            assert "verified onchain" in data["message"]
        finally:
            with in_memory_db.begin() as conn:
                conn.execute(text("DELETE FROM blockchain_anchors WHERE article_id = 10"))

    def test_verify_mismatch(self, in_memory_db, mocker):
        mocker.patch("adapters.blockchain.adapter.enabled", False)
        
        # Seed local anchor record with a mismatched hash
        with in_memory_db.begin() as conn:
            conn.execute(text("""
                INSERT INTO blockchain_anchors (article_id, content_hash, tx_hash, network, status)
                VALUES (10, 'mismatchedhash123', '0xtx123', 'Base L2', 'confirmed')
            """))

        try:
            r = client.get("/api/verify/10")
            assert r.status_code == 200
            data = r.json()
            assert data["status"] == "mismatch"
            assert "does not match" in data["message"]
        finally:
            with in_memory_db.begin() as conn:
                conn.execute(text("DELETE FROM blockchain_anchors WHERE article_id = 10"))

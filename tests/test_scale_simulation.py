import pytest
import os
import sys
import sqlite3
import time
import random
import logging
from concurrent.futures import ThreadPoolExecutor, as_completed
from unittest.mock import MagicMock
from sqlalchemy import create_engine, text

# Add src to python path so we can import from it
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src"))

from main import app
from fastapi.testclient import TestClient

DB_FILE = os.path.join(os.path.dirname(__file__), "scale_simulation.db")

@pytest.fixture(scope="module")
def scale_db():
    """Sets up a file-backed WAL-enabled SQLite database with 10,000+ tenants seeded."""
    # Ensure any old test DB is removed
    if os.path.exists(DB_FILE):
        try:
            os.remove(DB_FILE)
        except Exception:
            pass

    # Create engine and create schema
    engine = create_engine(f"sqlite:///{DB_FILE}")
    
    with engine.begin() as conn:
        conn.execute(text("PRAGMA journal_mode=WAL;"))
        conn.execute(text("""
            CREATE TABLE IF NOT EXISTS projects (
                id INTEGER PRIMARY KEY,
                name TEXT NOT NULL,
                target_location TEXT,
                buyer_persona TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        """))
        conn.execute(text("""
            CREATE TABLE IF NOT EXISTS project_settings (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                project_id INTEGER REFERENCES projects(id) ON DELETE CASCADE UNIQUE,
                default_llm TEXT DEFAULT 'router-fast',
                openai_api_key TEXT,
                gemini_api_key TEXT,
                groq_api_key TEXT,
                vampire_depth INTEGER DEFAULT 3
            )
        """))
        conn.execute(text("""
            CREATE TABLE IF NOT EXISTS entities (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                project_id INTEGER,
                name TEXT NOT NULL,
                proprietary_facts TEXT,
                UNIQUE(project_id, name)
            )
        """))
        conn.execute(text("""
            CREATE TABLE IF NOT EXISTS relationships (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                project_id INTEGER,
                subject_id INTEGER,
                predicate TEXT,
                object_id INTEGER,
                weight REAL DEFAULT 1.0,
                UNIQUE(subject_id, predicate, object_id)
            )
        """))
        conn.execute(text("""
            CREATE TABLE IF NOT EXISTS content_briefs (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                project_id INTEGER,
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
            CREATE TABLE IF NOT EXISTS published_articles (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                brief_id INTEGER,
                url TEXT,
                status TEXT DEFAULT 'pending_review',
                total_revenue REAL DEFAULT 0
            )
        """))
        conn.execute(text("CREATE INDEX IF NOT EXISTS idx_entities_project ON entities(project_id);"))
        conn.execute(text("CREATE INDEX IF NOT EXISTS idx_relationships_project ON relationships(project_id);"))
        conn.execute(text("CREATE INDEX IF NOT EXISTS idx_relationships_subject ON relationships(subject_id);"))
        conn.execute(text("CREATE INDEX IF NOT EXISTS idx_relationships_object ON relationships(object_id);"))
        conn.execute(text("CREATE INDEX IF NOT EXISTS idx_briefs_project ON content_briefs(project_id);"))


    print("\n[Simulation DB] Schema created. Seeding 10,000 tenants, 60,000 entities, 100,000 relationships, and 50,000 briefs...")
    start_time = time.time()

    # Seed data using fast raw SQLite batch transactions
    conn_raw = sqlite3.connect(DB_FILE)
    conn_raw.execute("PRAGMA journal_mode=WAL;")
    cursor = conn_raw.cursor()

    # 1. Seed 10,000 Projects
    projects = []
    settings = []
    for i in range(1, 10001):
        proj_id = i
        projects.append((proj_id, f"Simulated Tenant {i}", "Lagos", "Decision Makers"))
        settings.append((proj_id, "router-fast", "mock-key-1", "mock-key-2", "mock-key-3", 3))

    cursor.executemany(
        "INSERT INTO projects (id, name, target_location, buyer_persona) VALUES (?, ?, ?, ?)",
        projects
    )
    cursor.executemany(
        "INSERT INTO project_settings (project_id, default_llm, openai_api_key, gemini_api_key, groq_api_key, vampire_depth) VALUES (?, ?, ?, ?, ?, ?)",
        settings
    )

    # 2. Seed 60,000 Entities (6 entities per project)
    entities = []
    for i in range(1, 60001):
        proj_num = ((i - 1) // 6) + 1
        entities.append((i, proj_num, f"Entity {i}", f"Proprietary fact about entity {i}"))
    cursor.executemany(
        "INSERT INTO entities (id, project_id, name, proprietary_facts) VALUES (?, ?, ?, ?)",
        entities
    )

    # 3. Seed 100,000 Relationships (10 unique relationships per project)
    relationships = []
    pairs = [(0, 1), (1, 2), (2, 3), (3, 4), (4, 5), (5, 0), (0, 2), (1, 3), (2, 4), (3, 5)]
    for i in range(1, 100001):
        proj_num = ((i - 1) // 10) + 1
        base_entity_id = (proj_num - 1) * 6
        rel_idx = (i - 1) % 10
        sub_offset, obj_offset = pairs[rel_idx]
        subject_id = base_entity_id + sub_offset + 1
        object_id = base_entity_id + obj_offset + 1
        relationships.append((i, proj_num, subject_id, "competitor", object_id, 1.0))
    cursor.executemany(
        "INSERT INTO relationships (id, project_id, subject_id, predicate, object_id, weight) VALUES (?, ?, ?, ?, ?, ?)",
        relationships
    )


    # 4. Seed 50,000 Briefs (5 briefs per project)
    briefs = []
    for i in range(1, 50001):
        proj_num = ((i - 1) // 5) + 1
        primary_entity_id = ((proj_num - 1) * 6) + 1
        briefs.append((
            i,
            proj_num,
            primary_entity_id,
            f"Simulated SEO Brief {i}",
            "Lagos",
            "Transactional",
            "[]",
            "High gain content outline",
            "informational",
            "draft"
        ))
    cursor.executemany(
        "INSERT INTO content_briefs (id, project_id, primary_entity_id, title, location, intent, lsi_keywords, information_gain, tone, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        briefs
    )

    conn_raw.commit()
    conn_raw.close()

    duration = time.time() - start_time
    print(f"[Simulation DB] Seeding completed in {duration:.2f} seconds.")

    yield engine

    # Teardown: Clean up file
    if os.path.exists(DB_FILE):
        for ext in ["", "-wal", "-shm"]:
            fpath = DB_FILE + ext
            if os.path.exists(fpath):
                try:
                    os.remove(fpath)
                except Exception:
                    pass

def test_high_scale_simulation(mocker, scale_db, monkeypatch):
    """Simulates a 10,000+ customer base and stresses API endpoints under high concurrency."""
    print("\n--- Starting GEO Engine High-Scale Simulation & Stress Test ---")

    # 1. Patch main.py db configuration to route to the scale database
    mocker.patch("main.USE_POSTGRES", False)
    mocker.patch("main.get_sqla_engine", return_value=scale_db)
    mocker.patch("main.get_db_conn", side_effect=lambda: sqlite3.connect(DB_FILE))
    mocker.patch("tasks.get_db_conn", side_effect=lambda: sqlite3.connect(DB_FILE))


    # 2. Mock LLMProvider.generate to simulate transient rate limits and realistic delay
    original_generate = MagicMock()
    
    def mocked_generate(self, system_instruction, user_input, task_type="unknown", project_id=None):
        # 5% probability of triggering a transient HTTP 429 rate limit
        if random.random() < 0.05:
            logging.warning("[LLM Simulator] Injecting artificial 429 Rate Limit Error...")
            raise Exception("Error 429 - Rate limit exceeded")
        
        # Simulate slight network latency (10ms to 30ms) to ensure concurrent processing is validated
        time.sleep(random.uniform(0.01, 0.03))
        
        if task_type == "extract":
            return '[{"subject": "A", "predicate": "B", "object": "C", "weight": 0.8}]'
        elif task_type == "strategize":
            return "Simulated content brief strategy details."
        return "Authoritative simulated article content matching high-gain standards."

    mocker.patch("llm_provider.LLMProvider.generate", mocked_generate)

    # Initialize fastapi test client
    client = TestClient(app)

    # Telemetry metrics
    latencies = []
    success_count = 0
    failure_count = 0
    lock_contention_errors = 0

    # Threadpool tasks to execute
    def execute_request():
        nonlocal success_count, failure_count, lock_contention_errors
        start = time.time()
        
        # Randomly choose an endpoint to hit to create realistic mixed load
        endpoint = random.choice(["health", "onboard", "strategy", "router"])
        
        try:
            if endpoint == "health":
                response = client.get("/health")
                assert response.status_code == 200
            
            elif endpoint == "onboard":
                # Onboards a brand-new tenant under concurrent writes
                tenant_idx = random.randint(10001, 15000)
                payload = {
                    "business_name": f"Concurrent Biz {tenant_idx}",
                    "site_url": "https://simulatedbiz.io",
                    "target_location": "Lagos",
                    "cms_type": "wordpress",
                    "provider": "router-fast"
                }
                response = client.post("/api/tenants/onboard", json=payload)
                assert response.status_code == 200
                assert response.json()["status"] in ["accepted", "error"]

            elif endpoint == "strategy":
                # Strategy generation against existing tenant database
                payload = {
                    "location": "Lagos",
                    "provider": "router-fast",
                    "project_id": random.randint(1, 10000)  # Random existing tenant
                }
                response = client.post("/api/strategy/generate", json=payload)
                assert response.status_code == 200
                assert response.json()["status"] == "accepted"

            elif endpoint == "router":
                # Deployment request triggering content updates
                payload = {
                    "target_cms": "wordpress",
                    "project_id": random.randint(1, 10000)
                }
                response = client.post("/api/router/deploy", json=payload)
                assert response.status_code == 200
                assert response.json()["status"] == "accepted"

            success_count += 1

        except sqlite3.OperationalError as e:
            if "locked" in str(e).lower():
                lock_contention_errors += 1
            failure_count += 1
            logging.error(f"[Concurrency Error] SQLite lock error: {e}")
        except Exception as e:
            failure_count += 1
            logging.error(f"[Concurrency Error] Request failed: {e}")

        duration = time.time() - start
        latencies.append(duration)

    # 3. Execute 250 requests concurrently using 20 threads
    total_requests = 250
    concurrency_level = 20
    
    print(f"[Stress Test] Dispatching {total_requests} requests with concurrency of {concurrency_level} threads...")
    stress_start = time.time()
    
    with ThreadPoolExecutor(max_workers=concurrency_level) as executor:
        futures = [executor.submit(execute_request) for _ in range(total_requests)]
        for fut in as_completed(futures):
            fut.result()

    stress_duration = time.time() - stress_start
    print(f"[Stress Test] Completed in {stress_duration:.2f} seconds.")

    # 4. Calculate percentiles
    latencies.sort()
    p50 = latencies[int(len(latencies) * 0.50)] * 1000
    p90 = latencies[int(len(latencies) * 0.90)] * 1000
    p99 = latencies[int(len(latencies) * 0.99)] * 1000
    success_rate = (success_count / total_requests) * 100

    print(f"\n--- PERFORMANCE TELEMETRY ---")
    print(f"Total Requests:      {total_requests}")
    print(f"Success Rate:        {success_rate:.2f}% ({success_count} passed, {failure_count} failed)")
    print(f"SQLite Locks:        {lock_contention_errors} database locks encountered")
    print(f"Average Latency:     {(sum(latencies)/len(latencies))*1000:.2f} ms")
    print(f"p50 Latency:         {p50:.2f} ms")
    print(f"p90 Latency:         {p90:.2f} ms")
    print(f"p99 Latency:         {p99:.2f} ms")
    print(f"-----------------------------\n")

    # Assert basic scale bounds:
    # 1. Success rate should be extremely high (nearly 100% since transient failures are handled by retries)
    # 2. Zero database lock exhaustion errors thanks to WAL mode!
    assert success_rate >= 95.0
    assert lock_contention_errors == 0

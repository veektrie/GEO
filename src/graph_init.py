import os
import json
import logging
import sqlite3
import argparse

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')

def get_connection(args):
    """Returns a database connection based on the selected mode."""
    if args.sqlite:
        logging.info(f"Using SQLite database: {args.db_path}")
        return sqlite3.connect(args.db_path)
    else:
        import psycopg2
        logging.info(f"Connecting to PostgreSQL: {args.db_url}")
        return psycopg2.connect(args.db_url)

def create_schema(conn, is_sqlite):
    """
    Module 3: The Graph Initializer
    Creates the Relational Entity Mapping schema to track Topic Clusters and Link Weights.
    """
    id_type = "INTEGER PRIMARY KEY AUTOINCREMENT" if is_sqlite else "SERIAL PRIMARY KEY"
    
    queries = [
        f"""
        CREATE TABLE IF NOT EXISTS entities (
            id {id_type},
            name TEXT UNIQUE NOT NULL,
            type TEXT,
            proprietary_facts TEXT
        );
        """,
        f"""
        CREATE TABLE IF NOT EXISTS relationships (
            id {id_type},
            subject_id INTEGER REFERENCES entities(id),
            predicate TEXT NOT NULL,
            object_id INTEGER REFERENCES entities(id),
            weight FLOAT DEFAULT 1.0,
            UNIQUE(subject_id, predicate, object_id)
        );
        """
    ]
    
    cur = conn.cursor()
    try:
        for q in queries:
            cur.execute(q)
        conn.commit()
    finally:
        cur.close()
    logging.info("Database schema initialized.")

def insert_triplets(conn, triplets, is_sqlite):
    """Inserts triplets into the graph, handling automatic entity node creation."""
    if not triplets:
        return

    placeholder = "?" if is_sqlite else "%s"
    cur = conn.cursor()
    
    try:
        # 1. Ensure all entities exist
        entities = set()
        for t in triplets:
            entities.add((t['subject'],))
            entities.add((t['object'],))
            
        for entity in entities:
            if is_sqlite:
                cur.execute("INSERT OR IGNORE INTO entities (name) VALUES (?);", entity)
            else:
                cur.execute("INSERT INTO entities (name) VALUES (%s) ON CONFLICT (name) DO NOTHING;", entity)
        
        # 2. Map entity names to IDs
        cur.execute("SELECT name, id FROM entities;")
        entity_map = {row[0]: row[1] for row in cur.fetchall()}
        
        # 3. Insert relationships
        for t in triplets:
            subj_id = entity_map.get(t['subject'])
            obj_id = entity_map.get(t['object'])
            
            if subj_id and obj_id:
                if is_sqlite:
                    sql = "INSERT OR REPLACE INTO relationships (subject_id, predicate, object_id, weight) VALUES (?, ?, ?, ?);"
                else:
                    sql = """
                    INSERT INTO relationships (subject_id, predicate, object_id, weight) 
                    VALUES (%s, %s, %s, %s) 
                    ON CONFLICT (subject_id, predicate, object_id) 
                    DO UPDATE SET weight = EXCLUDED.weight;
                    """
                cur.execute(sql, (subj_id, t['predicate'], obj_id, t['weight']))
        
        conn.commit()
    finally:
        cur.close()
    
    logging.info(f"Successfully populated the Topic Graph.")

def load_graph_data(directory_path: str):
    """Loads extracted JSON triplets from the graph_data directory."""
    all_triplets = []
    if not os.path.exists(directory_path):
        return all_triplets
    for filename in os.listdir(directory_path):
        if filename.endswith(".json"):
            filepath = os.path.join(directory_path, filename)
            with open(filepath, "r", encoding="utf-8") as f:
                data = json.load(f)
                if 'triplets' in data:
                    all_triplets.extend(data['triplets'])
    return all_triplets

def main():
    parser = argparse.ArgumentParser(description="Day 3 Sprint: The Graph Initializer (Dual-Engine)")
    parser.add_argument("--sqlite", action="store_true", help="Use local SQLite instead of PostgreSQL")
    parser.add_argument("--db-path", default="graph.db", help="Path for SQLite database file")
    parser.add_argument("--db-url", default=os.environ.get("DATABASE_URL", ""), help="PostgreSQL Connection URL")
    args = parser.parse_args()
    
    triplets = load_graph_data("graph_data")
    if not triplets:
        logging.warning("No triplets found in graph_data/.")
        return
        
    try:
        conn = get_connection(args)
        create_schema(conn, args.sqlite)
        insert_triplets(conn, triplets, args.sqlite)
        conn.close()
        logging.info(f"Initialization complete. Your Knowledge Graph is live in {args.db_path if args.sqlite else 'PostgreSQL'}.")
    except Exception as e:
        logging.error(f"Failed: {e}")

if __name__ == "__main__":
    main()

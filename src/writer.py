import os
import logging
import argparse
from sqlalchemy import create_engine, text
from llm_provider import get_llm
from prompts import get_aeo_prompt

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')

def ensure_content_column(engine):
    with engine.begin() as conn:
        try:
            conn.execute(text("ALTER TABLE content_briefs ADD COLUMN markdown_content TEXT;"))
        except Exception:
            pass

def get_next_brief(engine):
    with engine.begin() as conn:
        result = conn.execute(text("""
            SELECT id, title, primary_entity_id, location, intent, lsi_keywords, information_gain, tone
            FROM content_briefs
            WHERE status = 'draft'
            ORDER BY id ASC
            LIMIT 1
        """))
        row = result.fetchone()
        if row:
            entity_id = row[2]
            entity_result = conn.execute(text("SELECT name FROM entities WHERE id = :id"), {"id": entity_id})
            entity_name = entity_result.fetchone()[0]
            
            return {
                'id': row[0],
                'title': row[1],
                'primary_entity': entity_name,
                'location': row[3],
                'intent': row[4],
                'lsi_keywords': row[5],
                'information_gain': row[6],
                'tone': row[7] if len(row) > 7 and row[7] else 'informational'
            }
        return None

def retrieve_rag_context(project_id, tenant_id, search_query: str, llm, engine, limit: int = 4) -> str:
    """
    RAG Retrieval: Uses pgvector cosine similarity to fetch the most relevant 
    research chunks for a given search query (e.g. brief title) for a tenant.
    """
    if not engine or not tenant_id:
        return ""
        
    if engine.dialect.name != 'postgresql':
        return ""

    try:
        from sqlalchemy import text as sqla_text
        
        # 1. Generate query embedding
        query_vector = llm.embed_text(search_query)
        vector_str = "[" + ",".join(map(str, query_vector)) + "]"
        
        # 2. Query top-K chunks using cosine distance (<=>)
        with engine.connect() as conn:
            rows = conn.execute(sqla_text("""
                SELECT chunk_content, entity_name
                FROM public.knowledge_graph_embeddings
                WHERE tenant_id = :tid
                ORDER BY embedding <=> :emb
                LIMIT :lim
            """), {
                "tid": tenant_id,
                "emb": vector_str,
                "lim": limit
            }).fetchall()
            
        if not rows:
            return ""
            
        context_blocks = []
        for i, row in enumerate(rows):
            chunk, source = row
            context_blocks.append(f"Source Chunk #{i+1} [{source}]:\n{chunk}")
            
        return "\n\n".join(context_blocks)
        
    except Exception as e:
        logging.error(f"[RAG-RETRIEVAL] Failed to retrieve RAG context: {e}")
        return ""

def generate_article(llm, brief, brand_voice=None, negative_keywords=None,
                     rag_context=None, kg_triplets=None, entity_schema_type="Organization"):
    """
    Module 5: The Writer Agent (AEO, BLUF & Semantic Triple Upgrade)
    Engineers 'Machine-Readable Truth' to capture Zero-Click and AI-cited traffic.
    Now injects structured KG triplets and entity schema type for GEO-grade output.
    """
    tone = brief.get('tone', 'informational')
    system_instruction = get_aeo_prompt(brief['title'], tone)

    brand_rules = f"\nBRAND VOICE OVERRIDE: {brand_voice}" if brand_voice else ""
    negative_rules = f"\nNEGATIVE KEYWORDS (DO NOT MENTION): {negative_keywords}" if negative_keywords else ""

    rag_section = ""
    if rag_context:
        rag_section = f"\nSEMANTIC KNOWLEDGE GRAPH CONTEXT (RAG retrieved sources):\n{rag_context}\n"

    # KG triplets: structured Subject → Predicate → Object rows from the knowledge graph.
    # These are distinct from RAG chunks — they are discrete facts that MUST be
    # asserted as explicit prose sentences per the Semantic Triple rule in _AEO_STRUCTURE §3.
    triplets_section = ""
    if kg_triplets:
        triplets_section = (
            "\nKNOWLEDGE GRAPH TRIPLETS (Assert each as an explicit prose sentence in the article body — "
            "Subject → Predicate → Object. See Structural Rule §3 for format requirements):\n"
            f"{kg_triplets}\n"
        )

    feedback_rules = ""
    if brief.get('editor_feedback'):
        feedback_rules = f"\nPREVIOUS EDITOR REJECTION FEEDBACK (You MUST address these numbered corrections):\n{brief['editor_feedback']}\n"

    user_prompt = f"""
ARTICLE BRIEF:
- Primary Entity: {brief['primary_entity']}
- Target Location: {brief['location']}
- High-Intent Title: {brief['title']}
- LSI Keywords: {brief['lsi_keywords']}
- Target Intent: {brief['intent']}
- Tone: {tone.upper()}
- Entity Schema Type: {entity_schema_type}{brand_rules}{negative_rules}
{rag_section}{triplets_section}{feedback_rules}
PROPRIETARY DATA (Must Include for Information Gain):
{brief['information_gain'] if brief['information_gain'] else '- [No specific proprietary data provided for this brief]'}

TASK:
Engineer the authoritative article following all structural rules (BLUF intro before any H2,
DAN framework per H2, semantic triple assertions in body, FAQ JSON-LD, Article entity JSON-LD).
"""
    return llm.generate(
        system_instruction=system_instruction,
        user_input=user_prompt
    )

def save_article(conn, brief_id, markdown_content, output_dir="published"):
    cur = conn.cursor()
    cur.execute("UPDATE content_briefs SET status = 'completed', markdown_content = ? WHERE id = ?", (markdown_content, brief_id))
    conn.commit()
    os.makedirs(output_dir, exist_ok=True)
    with open(os.path.join(output_dir, f"article_brief_{brief_id}.md"), "w", encoding="utf-8") as f:
        f.write(markdown_content)
    logging.info(f"AEO Article saved to published/article_brief_{brief_id}.md")

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--db-path", default="graph.db")
    parser.add_argument("--provider", help="LLM Provider (router-reasoning or router-fallback)")
    args = parser.parse_args()
    
    if not os.path.exists(args.db_path):
        logging.error(f"Database {args.db_path} not found.")
        return
        
    conn = sqlite3.connect(args.db_path)
    try:
        conn.execute("PRAGMA journal_mode=WAL;")
    except Exception:
        pass
    ensure_content_column(conn)
    brief = get_next_brief(conn)
    if not brief:
        logging.info("No drafts found in queue.")
        conn.close()
        return
        
    # Initialize the Agnostic Intelligence Layer
    llm = get_llm(provider=args.provider)
    
    article_content = generate_article(llm, brief)
    if article_content:
        save_article(conn, brief['id'], article_content)
    conn.close()

if __name__ == "__main__":
    main()

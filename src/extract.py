import os
import json
import logging
from pydantic import BaseModel, Field
from typing import List
from openai import OpenAI

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')

class Triplet(BaseModel):
    subject: str = Field(description="The main entity (e.g., 'Vee Clothing Company')")
    predicate: str = Field(description="The relationship (e.g., 'provides_service', 'located_in', 'specializes_in')")
    object: str = Field(description="The target entity (e.g., 'Bespoke Tailoring', 'Lagos', 'Corporate Uniforms')")
    weight: float = Field(description="Confidence/Importance score from 0.1 to 1.0")

class KnowledgeGraphExtraction(BaseModel):
    triplets: List[Triplet] = Field(description="A list of extracted triplets from the text")

def load_markdown_files(directory_path: str) -> dict:
    """Loads all markdown files from the target directory."""
    files_data = {}
    if not os.path.exists(directory_path):
        logging.error(f"Directory not found: {directory_path}")
        return files_data
        
    for filename in os.listdir(directory_path):
        if filename.endswith(".md"):
            with open(os.path.join(directory_path, filename), "r", encoding="utf-8") as f:
                files_data[filename] = f.read()
    return files_data

def extract_triplets(client: OpenAI, text_chunk: str, industry_context: str) -> KnowledgeGraphExtraction:
    """Calls the LLM to perform triplet extraction via Structured Outputs."""
    system_prompt = f"""
    You are an expert semantic Knowledge Graph engineer.
    Analyze the following text for a {industry_context} business.
    Extract key entities and their relationships.
    Focus on core brand identity, services provided, geographical targets, and unique value propositions.
    Do not extract noisy or temporary information. Use high-level semantic predicates (e.g., 'serves_region', 'manufactures').
    """
    
    try:
        # Using Structured Outputs (parse) to guarantee JSON matching the Pydantic schema
        completion = client.beta.chat.completions.parse(
            model="gpt-4o-mini", # Cost-effective for extraction loops
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": text_chunk}
            ],
            response_format=KnowledgeGraphExtraction,
        )
        return completion.choices[0].message.parsed
    except Exception as e:
        logging.error(f"LLM Extraction failed: {e}")
        return None

def main():
    import argparse
    parser = argparse.ArgumentParser(description="Day 2 Sprint: Triplet Extraction Loop")
    parser.add_argument("--input", default="raw_ingestion", help="Directory containing markdown files")
    parser.add_argument("--output", default="graph_data", help="Directory to save JSON output")
    parser.add_argument("--industry", default="Premium Tailoring and Apparel", help="Context for the LLM")
    args = parser.parse_args()
    
    api_key = os.environ.get("OPENAI_API_KEY")
    if not api_key:
        logging.error("OPENAI_API_KEY environment variable is missing. Set it via: $env:OPENAI_API_KEY='your-key'")
        return
        
    client = OpenAI(api_key=api_key)
    os.makedirs(args.output, exist_ok=True)
    
    documents = load_markdown_files(args.input)
    if not documents:
        logging.warning("No documents to process in the input directory.")
        return
        
    for filename, content in documents.items():
        logging.info(f"Extracting triplets from {filename}...")
        
        # Truncate content for safety (approx token limit guard)
        extracted_data = extract_triplets(client, content[:20000], args.industry)
        
        if extracted_data:
            out_file = os.path.join(args.output, filename.replace(".md", ".json"))
            with open(out_file, "w", encoding="utf-8") as f:
                json.dump(extracted_data.model_dump(), f, indent=2)
            logging.info(f"Saved {len(extracted_data.triplets)} triplets to {out_file}")

if __name__ == "__main__":
    main()

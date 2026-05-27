import sys
import os
from src.llm_provider import get_llm

def test_apis():
    providers = ["groq", "gemini", "mistral", "openai"]
    for p in providers:
        print(f"Testing {p.upper()}...")
        try:
            llm = get_llm(provider=p)
            if not llm.client:
                print(f"[{p.upper()}] FAILED: Client not initialized (missing API key).")
                continue
            
            # Temporary override to prevent fallback to other providers
            llm._get_configured_fallbacks = lambda x: [p]
            
            response = llm.generate(
                system_instruction="You are a helpful test assistant. Keep it extremely short.",
                user_input="Hello, this is a test. Reply with 'OK'."
            )
            
            if "Mock Article Content" in response:
                print(f"[{p.upper()}] FAILED: Fell back to mock response.")
            else:
                print(f"[{p.upper()}] SUCCESS: {response.strip()}")
        except Exception as e:
            print(f"[{p.upper()}] FAILED: {str(e)}")
            
if __name__ == "__main__":
    test_apis()

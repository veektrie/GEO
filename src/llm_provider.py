import os
import logging
from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()

# Admin instrumentation — fire-and-forget, won't crash the engine if unavailable
try:
    from admin_logger import log_token_usage, log_activity
    _ADMIN_LOGGING = True
except ImportError:
    _ADMIN_LOGGING = False

class LLMProvider:
    def __init__(self, provider="groq"):
        self.provider = provider.lower()
        self._initialize_client()

    def _initialize_client(self):
        try:
            if self.provider == "gemini":
                api_key = os.environ.get("GEMINI_API_KEY")
                if not api_key:
                    logging.warning("GEMINI_API_KEY missing.")
                    self.client = None
                    return
                # Gemini's OpenAI-compatible endpoint
                self.client = OpenAI(
                    api_key=api_key,
                    base_url="https://generativelanguage.googleapis.com/v1beta/openai/"
                )
                self.model = "gemini-2.5-flash"
            elif self.provider == "mistral":
                api_key = os.environ.get("MISTRAL_API_KEY")
                if not api_key:
                    logging.warning("MISTRAL_API_KEY missing.")
                    self.client = None
                    return
                # Mistral's OpenAI-compatible endpoint
                self.client = OpenAI(
                    api_key=api_key,
                    base_url="https://api.mistral.ai/v1"
                )
                self.model = "mistral-large-latest"
            elif self.provider == "groq":
                api_key = os.environ.get("GROQ_API_KEY")
                if not api_key:
                    logging.warning("GROQ_API_KEY missing.")
                    self.client = None
                    return
                # Groq's OpenAI-compatible endpoint
                self.client = OpenAI(
                    api_key=api_key,
                    base_url="https://api.groq.com/openai/v1"
                )
                self.model = "llama-3.3-70b-versatile"
            elif self.provider == "openai":
                api_key = os.environ.get("OPENAI_API_KEY")
                if not api_key:
                    logging.warning("OPENAI_API_KEY missing.")
                    self.client = None
                    return
                self.client = OpenAI(api_key=api_key)
                self.model = "gpt-4o"
            else:
                raise ValueError(f"Unsupported provider: {self.provider}")
        except Exception as e:
            logging.error(f"Failed to initialize LLM client: {e}")
            self.client = None
            self.model = None

    def _get_configured_fallbacks(self, initial_provider):
        providers = ["groq", "gemini", "mistral", "openai"]
        # Filter to only those with API keys, keeping the initial provider first if it exists
        keys = {
            "groq": "GROQ_API_KEY",
            "gemini": "GEMINI_API_KEY",
            "mistral": "MISTRAL_API_KEY",
            "openai": "OPENAI_API_KEY"
        }
        configured = [p for p in providers if os.environ.get(keys[p])]
        # Re-order so the requested provider is first
        if initial_provider in configured:
            configured.remove(initial_provider)
            configured.insert(0, initial_provider)
        elif initial_provider:
            # If they provided a custom supported model name or one not in keys
            configured.insert(0, initial_provider)
        return configured

    def generate(self, system_instruction, user_input,
                  task_type: str = "unknown", project_id: str = None):
        """
        Unified method to generate authoritative technical content.
        Includes exponential backoff retries and multi-provider fallback.

        Args:
            system_instruction: The system/role prompt
            user_input:         The user-turn content
            task_type:          Tag for the admin token log ('extract', 'write',
                                'strategize', 'vampire', 'triangulate')
            project_id:         Tenant UUID for per-client cost attribution
        """
        import time
        import random

        # Dynamic fallback list of configured providers
        fallback_order = self._get_configured_fallbacks(self.provider)
        if not fallback_order:
            # No API keys configured at all, fallback immediately to mock
            return self._mock_response(user_input)

        last_error = None
        for current_provider in fallback_order:
            original_provider = self.provider
            original_client = self.client
            original_model = self.model

            try:
                if current_provider != original_provider:
                    logging.info(f"LLM Fallback: Trying provider '{current_provider}' instead of '{original_provider}'")
                    self.provider = current_provider
                    self._initialize_client()

                if not self.client:
                    raise ValueError(f"Failed to initialize client for provider: {current_provider}")

                max_retries = 3
                backoff = 1.0
                for attempt in range(max_retries):
                    try:
                        response = self.client.chat.completions.create(
                            model=self.model,
                            messages=[
                                {"role": "system", "content": system_instruction},
                                {"role": "user", "content": user_input}
                            ],
                            temperature=0.7
                        )

                        # Admin instrumentation
                        if _ADMIN_LOGGING and hasattr(response, 'usage') and response.usage:
                            usage = response.usage
                            log_token_usage(
                                provider=self.provider,
                                model=self.model,
                                prompt_tokens=usage.prompt_tokens or 0,
                                completion_tokens=usage.completion_tokens or 0,
                                task_type=task_type,
                                project_id=project_id,
                            )

                        # Restore state if mutated
                        if current_provider != original_provider:
                            self.provider = original_provider
                            self.client = original_client
                            self.model = original_model

                        return response.choices[0].message.content

                    except Exception as e:
                        last_error = e
                        # Check if it looks like a rate limit (429) or transient error (5xx)
                        is_transient = "429" in str(e) or "rate limit" in str(e).lower() or "500" in str(e) or "503" in str(e) or "connection" in str(e).lower()
                        
                        if is_transient and attempt < max_retries - 1:
                            sleep_time = backoff + random.uniform(0, 0.5)
                            logging.warning(f"Transient error with LLM provider {self.provider} (attempt {attempt+1}/{max_retries}): {e}. Retrying in {sleep_time:.2f}s...")
                            time.sleep(sleep_time)
                            backoff *= 2.0
                        else:
                            raise e

            except Exception as e:
                logging.error(f"LLM call failed for provider '{current_provider}': {e}")
                last_error = e
                # Restore original client/provider state before trying next fallback
                self.provider = original_provider
                self.client = original_client
                self.model = original_model
                continue

        # If all providers failed, fallback to mock response
        logging.error(f"All LLM providers in fallback chain failed. Last error: {last_error}")
        if _ADMIN_LOGGING:
            log_activity(
                event_type="ERROR",
                message=f"All LLM providers failed. Last error: {str(last_error)[:200]}",
                severity="error",
                project_id=project_id,
                payload={"error": str(last_error)}
            )
        return self._mock_response(user_input)

    def embed_text(self, text: str) -> list[float]:
        """
        Generates a vector embedding for the given text.
        By default, uses OpenAI's text-embedding-3-small (1536 dimensions).
        If OpenAI is not configured, or fails, returns a dummy mock vector of 1536 dimensions.
        """
        api_key = os.environ.get("OPENAI_API_KEY")
        if not api_key:
            logging.warning("[LLM] OPENAI_API_KEY missing. Returning mock embedding.")
            return self._mock_embedding(text)
            
        try:
            client = OpenAI(api_key=api_key)
            resp = client.embeddings.create(
                input=[text],
                model="text-embedding-3-small"
            )
            return resp.data[0].embedding
        except Exception as e:
            logging.error(f"[LLM] OpenAI embedding generation failed: {e}")
            return self._mock_embedding(text)

    def _mock_embedding(self, text: str) -> list[float]:
        """Generates a deterministic 1536-dimensional mock embedding list."""
        import hashlib
        h = hashlib.sha256(text.encode('utf-8')).digest()
        vector = []
        for i in range(1536):
            byte_val = h[(i * 7) % len(h)]
            val = (byte_val / 255.0) * 2.0 - 1.0
            vector.append(val)
        return vector

    def _mock_response(self, user_input):
        """Fallback mock response for testing without API keys."""
        logging.info(f"Mock Mode ({self.provider}): Simulating authoritative narrative.")
        return f"# Mock Article Content\n\nThis is a simulated response from {self.provider} for: {user_input[:50]}..."

# Usage singleton for global access
def get_llm(provider=None):
    # Route to Groq for speed by default, or fallback to the env variable
    provider = provider or os.getenv("DEFAULT_LLM_PROVIDER", "groq")
    return LLMProvider(provider=provider)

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
                self.model = "gemini-1.5-pro"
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

    def generate(self, system_instruction, user_input,
                  task_type: str = "unknown", project_id: str = None):
        """
        Unified method to generate authoritative technical content.

        Args:
            system_instruction: The system/role prompt
            user_input:         The user-turn content
            task_type:          Tag for the admin token log ('extract', 'write',
                                'strategize', 'vampire', 'triangulate')
            project_id:         Tenant UUID for per-client cost attribution
        """
        if not self.client:
            return self._mock_response(user_input)

        try:
            # Standard OpenAI SDK for all providers
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": system_instruction},
                    {"role": "user", "content": user_input}
                ],
                temperature=0.7
            )

            # ── Admin instrumentation ─────────────────────────────────────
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
            # ─────────────────────────────────────────────────────────────

            return response.choices[0].message.content

        except Exception as e:
            logging.error(f"LLM Generation failed ({self.provider}): {e}")
            if _ADMIN_LOGGING:
                log_activity(
                    event_type="ERROR",
                    message=f"LLM call failed [{self.provider}/{self.model}]: {str(e)[:200]}",
                    severity="error",
                    project_id=project_id,
                    payload={"provider": self.provider, "model": self.model,
                             "task_type": task_type, "error": str(e)}
                )
            return self._mock_response(user_input)

    def _mock_response(self, user_input):
        """Fallback mock response for testing without API keys."""
        logging.info(f"Mock Mode ({self.provider}): Simulating authoritative narrative.")
        return f"# Mock Article Content\n\nThis is a simulated response from {self.provider} for: {user_input[:50]}..."

# Usage singleton for global access
def get_llm(provider=None):
    # Route to Groq for speed by default, or fallback to the env variable
    provider = provider or os.getenv("DEFAULT_LLM_PROVIDER", "groq")
    return LLMProvider(provider=provider)

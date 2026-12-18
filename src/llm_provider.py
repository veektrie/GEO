"""
llm_provider.py — Agnostic Intelligence Layer (Cencori Gateway)

All chat completion calls route through the Cencori managed pool at
https://api.cencori.com/v1. A single CENCORI_API_KEY is all that is needed —
no external provider keys required. Cencori handles routing, failover, and
observability internally.

Embeddings (for pgvector RAG) still go directly to OpenAI via OPENAI_API_KEY
because Cencori does not currently proxy embedding models.

Data residency note:
  Prompts and responses pass through Cencori's infrastructure for routing and
  security scanning. PII masking (EMAIL, PHONE) should be enabled in the
  Cencori dashboard under Security → Scan before deploying to production.
  See Phase 3 of the Cencori integration plan.
"""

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

# ── Cencori Gateway Config ───────────────────────────────────────────────────

CENCORI_BASE_URL = "https://api.cencori.com/v1"

# Maps the engine's internal provider alias → the model ID (or Router name) Cencori will route.
# To change which model a task uses, update DEFAULT_LLM_PROVIDER in .env
# or pass provider= explicitly to get_llm().
CENCORI_ROUTER_MAP: dict[str, str] = {
    "router-fast":       "router-fast",       # High-speed: research, strategy, vampire
    "router-reasoning":  "router-reasoning",  # Complex reasoning tasks
    "router-writing":    "router-writing",    # Writing tasks (nuanced long-form output)
    "router-fallback":   "router-fallback",   # Fallback / explicit selection
}


class LLMProvider:
    def __init__(self, provider: str = "router-fast"):
        self.provider = provider.lower()
        self._initialize_client()

    # ── Client Initialisation ────────────────────────────────────────────────

    def _initialize_client(self):
        """
        Create a single OpenAI-SDK client pointed at Cencori's gateway.
        The model name is resolved from CENCORI_ROUTER_MAP using the provider alias.
        If the provider alias is not in the map, it is used as a literal model ID
        (allows callers to pass e.g. provider="claude-sonnet-4.5" directly).
        """
        api_key = os.environ.get("CENCORI_API_KEY")

        if not api_key or api_key == "csk_your_key_here":
            logging.warning(
                "[LLM] CENCORI_API_KEY is not set. "
                "All generate() calls will return mock responses. "
                "Add your key to .env: CENCORI_API_KEY=csk_..."
            )
            self.client = None
            self.model = None
            return

        self.client = OpenAI(
            api_key=api_key,
            base_url=CENCORI_BASE_URL,
        )

        # Resolve the model: check the alias map first, fall back to literal
        self.model = CENCORI_ROUTER_MAP.get(self.provider, self.provider)
        logging.debug(
            f"[LLM] Cencori client initialised — alias='{self.provider}' "
            f"model='{self.model}'"
        )

    # ── Fallback Chain ───────────────────────────────────────────────────────

    def _get_configured_fallbacks(self, initial_provider: str) -> list[str]:
        """
        Cencori handles provider failover internally across its managed pool.
        We return a single sentinel so the retry loop in generate() still works
        as defence-in-depth against transient gateway errors.
        """
        if os.environ.get("CENCORI_API_KEY") or getattr(self, "client", None):
            return ["cencori"]
        return []

    # ── Primary Generate Method ──────────────────────────────────────────────

    def generate(
        self,
        system_instruction: str,
        user_input: str,
        task_type: str = "unknown",
        project_id: str = None,
    ) -> str:
        """
        Send a chat completion request through the Cencori gateway.

        Args:
            system_instruction: The system/role prompt
            user_input:         The user-turn content
            task_type:          Tag for admin token log
                                ('extract' | 'write' | 'strategize' |
                                 'vampire' | 'triangulate')
            project_id:         Tenant UUID — passed to Cencori as the `user`
                                field for per-tenant cost attribution in the
                                Cencori dashboard. Also used for internal
                                admin_token_logs.

        Returns:
            The model's response as a plain string.
            Falls back to _mock_response() if all retries fail.
        """
        import time
        import random

        fallback_order = self._get_configured_fallbacks(self.provider)

        if not fallback_order or not self.client:
            logging.warning("[LLM] No Cencori client available. Returning mock response.")
            return self._mock_response(user_input)

        last_error = None
        max_retries = 3
        backoff = 1.0

        for attempt in range(max_retries):
            try:
                response = self.client.chat.completions.create(
                    model=self.model,
                    messages=[
                        {"role": "system", "content": system_instruction},
                        {"role": "user",   "content": user_input},
                    ],
                    temperature=0.7,
                    # Per-tenant attribution: Cencori uses this to group usage
                    # by tenant in its observability dashboard.
                    user=str(project_id) if project_id else None,
                )

                # ── Admin instrumentation ────────────────────────────────────
                if _ADMIN_LOGGING and hasattr(response, "usage") and response.usage:
                    usage = response.usage

                    # Capture Cencori request ID for cross-referencing logs
                    # (populated in Phase 2 logger cleanup)
                    cencori_req_id = None
                    try:
                        if hasattr(response, "_raw_response"):
                            cencori_req_id = response._raw_response.headers.get(
                                "x-cencori-request-id"
                            )
                    except Exception:
                        pass  # Non-critical — log without it

                    log_token_usage(
                        provider=self.provider,
                        model=self.model,
                        prompt_tokens=usage.prompt_tokens or 0,
                        completion_tokens=usage.completion_tokens or 0,
                        task_type=task_type,
                        project_id=project_id,
                        cencori_request_id=cencori_req_id,  # cross-reference to Cencori dashboard
                    )

                return response.choices[0].message.content

            except Exception as e:
                last_error = e
                is_transient = (
                    "429" in str(e)
                    or "rate limit" in str(e).lower()
                    or "500" in str(e)
                    or "503" in str(e)
                    or "connection" in str(e).lower()
                    or "timeout" in str(e).lower()
                )

                if is_transient and attempt < max_retries - 1:
                    sleep_time = backoff + random.uniform(0, 0.5)
                    logging.warning(
                        f"[LLM] Transient Cencori gateway error "
                        f"(attempt {attempt + 1}/{max_retries}): {e}. "
                        f"Retrying in {sleep_time:.2f}s..."
                    )
                    time.sleep(sleep_time)
                    backoff *= 2.0
                else:
                    # Non-transient or final attempt — bail immediately
                    break

        # All retries exhausted
        logging.error(
            f"[LLM] Cencori gateway failed after {max_retries} attempts. "
            f"Last error: {last_error}"
        )
        if _ADMIN_LOGGING:
            log_activity(
                event_type="ERROR",
                message=f"Cencori gateway failed after {max_retries} retries. "
                        f"Last error: {str(last_error)[:200]}",
                severity="error",
                project_id=project_id,
                payload={"error": str(last_error), "model": self.model},
            )
        return self._mock_response(user_input)

    # ── Embedding (Direct OpenAI — not via Cencori) ──────────────────────────

    def embed_text(self, text: str) -> list[float]:
        """
        Generates a 1536-dimension vector embedding using OpenAI's
        text-embedding-3-small model.

        This call goes DIRECTLY to OpenAI, NOT through Cencori, because
        Cencori does not currently proxy embedding endpoints.
        OPENAI_API_KEY must be set in .env for this to work in production.

        Falls back to a deterministic mock vector if the key is absent,
        which keeps the local dev RAG pipeline functional (with random
        similarity scores — good enough for testing).
        """
        api_key = os.environ.get("OPENAI_API_KEY")
        if not api_key or api_key == "your_openai_api_key":
            logging.warning(
                "[LLM] OPENAI_API_KEY missing or not set. "
                "Returning deterministic mock embedding for RAG pipeline. "
                "Similarity scores will be random in dev."
            )
            return self._mock_embedding(text)

        try:
            client = OpenAI(api_key=api_key)
            resp = client.embeddings.create(
                input=[text],
                model="text-embedding-3-small",
            )
            return resp.data[0].embedding
        except Exception as e:
            logging.error(f"[LLM] OpenAI embedding failed: {e}")
            return self._mock_embedding(text)

    # ── Internal Fallbacks ───────────────────────────────────────────────────

    def _mock_embedding(self, text: str) -> list[float]:
        """
        Returns a deterministic 1536-dimensional mock embedding.
        Derived from SHA-256 of the input text so the same text always
        produces the same vector — useful for reproducible dev/test runs.
        """
        import hashlib
        h = hashlib.sha256(text.encode("utf-8")).digest()
        vector = []
        for i in range(1536):
            byte_val = h[(i * 7) % len(h)]
            val = (byte_val / 255.0) * 2.0 - 1.0
            vector.append(val)
        return vector

    def _mock_response(self, user_input: str) -> str:
        """
        Last-resort fallback when Cencori gateway is unreachable.
        Returns a clearly-labelled mock string so the pipeline never hard-crashes.
        """
        logging.info(
            f"[LLM] Mock mode active (provider={self.provider}). "
            "This response will NOT be a real LLM output."
        )
        return (
            f"# Mock Response — Cencori Gateway Unavailable\n\n"
            f"Provider alias: {self.provider} | Model: {self.model}\n"
            f"Input (first 100 chars): {user_input[:100]}...\n\n"
            f"Ensure CENCORI_API_KEY is set in .env and the Cencori dashboard "
            f"shows the project as active."
        )


# ── Module-Level Singleton Factory ───────────────────────────────────────────

def get_llm(provider: str = None) -> LLMProvider:
    """
    Returns an LLMProvider instance configured for the given provider alias.

    The alias is resolved to a Cencori-routed model via CENCORI_ROUTER_MAP.
    If no alias is given, falls back to DEFAULT_LLM_PROVIDER in .env (default: router-fast).

    Usage:
        llm = get_llm()                     # → router-fast
        llm = get_llm("router-reasoning")   # → router-reasoning
        llm = get_llm("router-writing")     # → router-writing
        llm = get_llm("gpt-4o")             # → literal model ID passed to Cencori
    """
    resolved = provider or os.getenv("DEFAULT_LLM_PROVIDER", "router-fast")
    return LLMProvider(provider=resolved)

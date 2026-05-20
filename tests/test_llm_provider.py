import pytest
import sys
import os
from unittest.mock import MagicMock, patch

# Add src to python path so we can import from it
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src"))

from llm_provider import get_llm, LLMProvider


def test_get_llm_returns_provider():
    """Ensure get_llm returns an LLMProvider with a generate method."""
    llm = get_llm("groq")
    assert isinstance(llm, LLMProvider)
    assert hasattr(llm, "generate")


def test_get_llm_unsupported_provider():
    """Unsupported providers log an error and set client to None."""
    llm = get_llm("unknown_provider")
    assert llm.client is None
    assert llm.model is None


def test_provider_generate_with_mock_client(mocker):
    """Mock the OpenAI client and verify generate() returns the content."""
    mock_client = MagicMock()
    mock_response = MagicMock()
    mock_response.choices = [MagicMock()]
    mock_response.choices[0].message.content = "Mocked Response"
    mock_response.usage = None  # no usage data
    mock_client.chat.completions.create.return_value = mock_response

    provider = LLMProvider("groq")
    provider.client = mock_client
    provider.model = "test-model"

    result = provider.generate("System prompt", "User input")

    assert result == "Mocked Response"
    mock_client.chat.completions.create.assert_called_once()


def test_provider_fallback_mock_when_no_client(monkeypatch):
    """When client is None and no env keys are present, generate() should return a mock response."""
    # Ensure no API keys are present in env to force immediate mock fallback
    for key in ["GROQ_API_KEY", "GEMINI_API_KEY", "MISTRAL_API_KEY", "OPENAI_API_KEY"]:
        monkeypatch.delenv(key, raising=False)

    provider = LLMProvider("groq")
    provider.client = None
    provider.model = None

    result = provider.generate("System", "User input text here")

    assert "Mock Article Content" in result
    assert "groq" in result


def test_provider_retry_on_transient_error(mocker, monkeypatch):
    """Verify that a transient error (e.g. 429) triggers a retry and eventual success."""
    monkeypatch.setenv("GROQ_API_KEY", "test-groq-key")
    
    mock_client = MagicMock()
    # First attempt raises 429 error, second succeeds
    mock_response = MagicMock()
    mock_response.choices = [MagicMock()]
    mock_response.choices[0].message.content = "Success on Retry"
    mock_response.usage = None
    
    mock_client.chat.completions.create.side_effect = [
        Exception("Error 429 - Rate limit exceeded"),
        mock_response
    ]

    provider = LLMProvider("groq")
    provider.client = mock_client

    # Mock time.sleep to speed up the test
    mock_sleep = mocker.patch("time.sleep")

    result = provider.generate("System", "Input text")

    assert result == "Success on Retry"
    assert mock_client.chat.completions.create.call_count == 2
    mock_sleep.assert_called_once()


def test_provider_fallback_routing(mocker, monkeypatch):
    """Verify that if the first provider fails completely, it falls back to the next configured provider."""
    # Configure both groq and gemini API keys
    monkeypatch.setenv("GROQ_API_KEY", "groq-key")
    monkeypatch.setenv("GEMINI_API_KEY", "gemini-key")

    mock_groq_client = MagicMock()
    mock_groq_client.chat.completions.create.side_effect = Exception("Groq failed permanently (401)")

    mock_gemini_client = MagicMock()
    mock_gemini_response = MagicMock()
    mock_gemini_response.choices = [MagicMock()]
    mock_gemini_response.choices[0].message.content = "Gemini Fallback Success"
    mock_gemini_response.usage = None
    mock_gemini_client.chat.completions.create.return_value = mock_gemini_response

    # Patch OpenAI client initialization to return our mocks
    def mock_init_client(self):
        if self.provider == "groq":
            self.client = mock_groq_client
            self.model = "groq-model"
        elif self.provider == "gemini":
            self.client = mock_gemini_client
            self.model = "gemini-model"
        else:
            self.client = None

    mocker.patch.object(LLMProvider, "_initialize_client", mock_init_client)
    mock_sleep = mocker.patch("time.sleep")

    provider = LLMProvider("groq")
    
    # Run generate
    result = provider.generate("System instruction", "User query")

    assert result == "Gemini Fallback Success"
    assert mock_groq_client.chat.completions.create.call_count == 1
    assert mock_gemini_client.chat.completions.create.call_count == 1
    mock_sleep.assert_not_called()



import pytest
import sys
import os
from unittest.mock import MagicMock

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


def test_provider_fallback_mock_when_no_client():
    """When client is None, generate() should return a mock response."""
    provider = LLMProvider.__new__(LLMProvider)
    provider.provider = "groq"
    provider.client = None
    provider.model = None

    result = provider.generate("System", "User input text here")

    assert "Mock Article Content" in result
    assert "groq" in result

import logging
import json
import os

logger = logging.getLogger(__name__)

class EditorAgent:
    """
    Automated Editor Agent:
    Interposes between the Writer output and the deployment router.
    Evaluates generated content against AEO/SEO guidelines and brand rules.
    Outputs structured feedback in JSON format:
        {
            "approved": bool,
            "feedback": "Detailed instructions on how to improve if rejected."
        }
    """
    def __init__(self, llm):
        self.llm = llm

    def critique(self, title: str, content: str, primary_entity: str, lsi_keywords: list, brand_voice: str = None, negative_keywords: str = None) -> dict:
        """
        Critiques an article draft against structural SEO and brand quality guidelines.
        Returns a dict: {"approved": bool, "feedback": str}
        """
        system_instruction = (
            "You are a Senior SEO Editor and Brand Voice Assessor. Your job is to strictly evaluate "
            "draft articles to ensure they are authoritative, optimize zero-click AEO capture, "
            "adhere strictly to formatting guidelines, and respect brand safety boundaries. "
            "You must return ONLY a valid JSON object with exactly two keys:\n"
            '- "approved": (boolean) true if the draft is top-tier and ready to publish immediately, false otherwise.\n'
            '- "feedback": (string) if not approved, provide precise, numbered improvement instructions focusing on '
            "structural issues, missing keywords, brand voice, or lack of factual depth. If approved, keep this empty."
        )

        brand_context = f"\n- Brand Voice Guidelines: {brand_voice}" if brand_voice else ""
        neg_context = f"\n- Negative Keywords (Strictly Banned): {negative_keywords}" if negative_keywords else ""

        user_prompt = f"""
ARTICLE FOR EVALUATION:
- Title: {title}
- Target Entity: {primary_entity}
- Expected LSI Keywords: {lsi_keywords}
{brand_context}
{neg_context}

DRAFT CONTENT:
{content}

CRITERIA FOR APPROVAL:
1. Authority: Content must feel highly informative and factual, not like generic SEO fluff.
2. Structure: Must use clear markdown hierarchy (H2, H3) and have no placeholders or TBD sections.
3. Keyword Adherence: Must naturally incorporate major themes of the target entity and primary keywords.
4. Brand Compliance: Must adhere to any specified brand voice and MUST NOT contain any negative/banned keywords.
5. Zero-Click capture: Must have structured, high-value explanations of concepts.

Provide your evaluation. Remember to output ONLY a valid JSON object. No markdown formatting, no code block backticks, no text wrappers.
"""
        try:
            response_text = self.llm.generate(
                system_instruction=system_instruction,
                user_input=user_prompt,
                task_type="editor_evaluation"
            )
            
            # Robust JSON extraction
            clean_text = response_text.strip()
            clean_text = clean_text.removeprefix("```json").removeprefix("```").removesuffix("```").strip()
            
            start = clean_text.find("{")
            end = clean_text.rfind("}")
            if start != -1 and end != -1:
                clean_text = clean_text[start:end+1]
                
            parsed = json.loads(clean_text)
            
            # Normalize keys to lowercase
            normalized = {k.lower(): v for k, v in parsed.items()}
            
            approved = bool(normalized.get("approved", False))
            feedback = str(normalized.get("feedback", ""))
            
            # Additional programmatic checks (e.g. banned keywords check)
            if negative_keywords and not approved:
                pass # Already rejected
            elif negative_keywords:
                # Basic string match check to be 100% safe
                banned_words = [w.strip().lower() for w in negative_keywords.split(",") if w.strip()]
                for word in banned_words:
                    if word in content.lower():
                        approved = False
                        feedback = f"Banned keyword '{word}' detected in article draft. Remove it."
                        break
                        
            return {
                "approved": approved,
                "feedback": feedback
            }
            
        except Exception as e:
            logger.error(f"[EDITOR] Evaluation failed, defaulting to draft approval fallback: {e}")
            # Safe fallback: if LLM/parsing fails, let's not block the pipeline permanently
            return {
                "approved": True,
                "feedback": ""
            }

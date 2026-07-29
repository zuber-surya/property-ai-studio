import json
import re
from typing import Any, Dict, List, Optional

from app.core.config import settings
from app.exceptions import AppException


class GeminiUnavailableError(AppException):
    def __init__(self, detail: str = "Gemini API is not configured"):
        super().__init__(detail=detail, status_code=503, code="ai_unavailable")


def _ensure_client():
    if not settings.GEMINI_API_KEY:
        raise GeminiUnavailableError(
            "GEMINI_API_KEY is not set. AI features are unavailable."
        )
    try:
        import google.generativeai as genai
    except ImportError as exc:
        raise GeminiUnavailableError(
            "google-generativeai package is not installed."
        ) from exc
    genai.configure(api_key=settings.GEMINI_API_KEY)
    return genai


def _extract_json(text: str) -> Dict[str, Any]:
    text = (text or "").strip()
    if not text:
        return {}
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        match = re.search(r"\{[\s\S]*\}", text)
        if match:
            return json.loads(match.group(0))
        raise


def generate_text(prompt: str, *, json_mode: bool = False) -> str:
    genai = _ensure_client()
    model = genai.GenerativeModel(settings.GEMINI_MODEL)
    generation_config = {"response_mime_type": "application/json"} if json_mode else None
    response = model.generate_content(prompt, generation_config=generation_config)
    return getattr(response, "text", None) or ""


def property_inventory_brief(properties: List[Any]) -> List[Dict[str, Any]]:
    brief = []
    for p in properties:
        brief.append(
            {
                "id": str(p.id),
                "title": p.title,
                "price": p.price,
                "price_display": p.price_display,
                "city": p.city,
                "state": p.state,
                "location_tag": p.location_tag,
                "bedrooms": p.bedrooms,
                "bathrooms": p.bathrooms,
                "sqft": p.sqft,
                "property_type": p.property_type,
                "amenities": [a.name for a in (p.property_amenities or [])],
                "description": (p.description or "")[:280],
            }
        )
    return brief


def parse_search_query(query: str, properties: List[Any]) -> Dict[str, Any]:
    inventory = property_inventory_brief(properties)
    prompt = f"""You are an expert real estate AI parsing query system.
Analyze the following user search query: "{query}"

Here is our current property inventory JSON:
{json.dumps(inventory, indent=2)}

Return a JSON object with:
1. "extractedIntent": A summary string of what the user is seeking.
2. "filters": Object with extracted fields:
   - "priceMax": number or null
   - "bedrooms": number or null
   - "locationKeywords": string array
   - "desiredAmenities": string array
   - "propertyType": string or null
3. "matchedProperties": An array of objects with:
   - "id": string matching property id
   - "matchScore": number (integer 0-100 indicating relevance)
   - "reason": brief 1-sentence reason why it matches

Respond ONLY with valid JSON."""
    text = generate_text(prompt, json_mode=True)
    return _extract_json(text)


def chat_reply(
    message: str,
    properties: List[Any],
    history: Optional[List[Dict[str, str]]] = None,
) -> str:
    inventory = property_inventory_brief(properties)
    history_text = ""
    if history:
        history_text = "\n".join(
            f"{h.get('role', 'user')}: {h.get('content', '')}" for h in history[-8:]
        )

    prompt = f"""You are "Property AI Studio" assistant, a top-tier real estate advisor.
You help buyers and agents find properties and answer listing questions.

Current Available Properties Dataset:
{json.dumps(inventory, indent=2)}

Conversation history:
{history_text or "(none)"}

User Message: "{message}"

Give a friendly, professional, structured response. If relevant, recommend specific properties
from the inventory above using their exact titles. Keep formatting clean and readable."""
    return generate_text(prompt, json_mode=False)

from typing import Any, Dict, List, Optional
from uuid import UUID

from fastapi import APIRouter, Depends
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session, joinedload

from app.api.deps import get_current_active_user
from app.db.session import get_db
from app.exceptions import AppException
from app.models import User
from app.models.property import Property
from app.schemas.property import PropertyInDBBase
from app.services import gemini_service

router = APIRouter()


class AISearchRequest(BaseModel):
    query: str = Field(..., min_length=1)


class MatchedProperty(BaseModel):
    id: str
    matchScore: int
    reason: str


class AISearchResponse(BaseModel):
    success: bool = True
    extractedIntent: Optional[str] = None
    filters: Dict[str, Any] = {}
    matchedProperties: List[MatchedProperty] = []
    properties: List[PropertyInDBBase] = []
    fallback: bool = False
    message: Optional[str] = None


class ChatMessage(BaseModel):
    role: str
    content: str


class AIChatRequest(BaseModel):
    message: str = Field(..., min_length=1)
    history: Optional[List[ChatMessage]] = None


class AIChatResponse(BaseModel):
    success: bool = True
    reply: str
    fallback: bool = False


def _load_properties(db: Session) -> List[Property]:
    return (
        db.query(Property)
        .options(joinedload(Property.property_amenities))
        .filter(Property.deleted_at.is_(None))
        .limit(100)
        .all()
    )


def _fallback_search(query: str, properties: List[Property]) -> AISearchResponse:
    q = query.lower()
    scored = []
    for p in properties:
        hay = " ".join(
            [
                p.title or "",
                p.city or "",
                p.state or "",
                p.location_tag or "",
                p.property_type or "",
                p.description or "",
            ]
        ).lower()
        score = 40 if any(tok in hay for tok in q.split() if len(tok) > 2) else 0
        if score:
            scored.append(
                MatchedProperty(
                    id=str(p.id),
                    matchScore=score,
                    reason="Keyword match against listing text (AI unavailable).",
                )
            )
    scored.sort(key=lambda m: m.matchScore, reverse=True)
    ids = {m.id for m in scored[:12]}
    matched_props = [p for p in properties if str(p.id) in ids]
    return AISearchResponse(
        extractedIntent=query,
        filters={},
        matchedProperties=scored[:12],
        properties=matched_props,
        fallback=True,
        message="Gemini unavailable; used keyword fallback search.",
    )


@router.post("/search", response_model=AISearchResponse)
def ai_search(
    body: AISearchRequest,
    db: Session = Depends(get_db),
    _user: User = Depends(get_current_active_user),
):
    properties = _load_properties(db)
    try:
        parsed = gemini_service.parse_search_query(body.query, properties)
    except gemini_service.GeminiUnavailableError:
        return _fallback_search(body.query, properties)
    except Exception as exc:
        raise AppException(
            detail=f"AI search failed: {exc}",
            status_code=502,
            code="ai_error",
        )

    matched_raw = parsed.get("matchedProperties") or []
    matched: List[MatchedProperty] = []
    for item in matched_raw:
        try:
            matched.append(
                MatchedProperty(
                    id=str(item.get("id")),
                    matchScore=int(item.get("matchScore") or 0),
                    reason=str(item.get("reason") or ""),
                )
            )
        except Exception:
            continue

    id_set = {m.id for m in matched}
    props = [p for p in properties if str(p.id) in id_set]
    # preserve match order
    order = {m.id: i for i, m in enumerate(matched)}
    props.sort(key=lambda p: order.get(str(p.id), 999))

    return AISearchResponse(
        extractedIntent=parsed.get("extractedIntent"),
        filters=parsed.get("filters") or {},
        matchedProperties=matched,
        properties=props,
        fallback=False,
    )


@router.post("/chat", response_model=AIChatResponse)
def ai_chat(
    body: AIChatRequest,
    db: Session = Depends(get_db),
    _user: User = Depends(get_current_active_user),
):
    properties = _load_properties(db)
    history = (
        [{"role": h.role, "content": h.content} for h in body.history]
        if body.history
        else None
    )
    try:
        reply = gemini_service.chat_reply(body.message, properties, history)
        return AIChatResponse(reply=reply or "I couldn't generate a reply.", fallback=False)
    except gemini_service.GeminiUnavailableError as exc:
        return AIChatResponse(
            reply=(
                "AI assistant is offline because GEMINI_API_KEY is not configured. "
                "You can still browse properties on the Properties page."
            ),
            fallback=True,
        )
    except Exception as exc:
        raise AppException(
            detail=f"AI chat failed: {exc}",
            status_code=502,
            code="ai_error",
        )

from datetime import datetime, timezone

from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy import text
from sqlalchemy.orm import Session

from app.api.deps import require_roles
from app.db.session import get_db
from app.models import Lead, Property, User
from app.models.notification import Notification

router = APIRouter()


class HealthResponse(BaseModel):
    status: str
    version: str
    timestamp: str
    database: str


class AdminStatsResponse(BaseModel):
    status: str
    database: str
    version: str
    users: int
    properties: int
    leads: int
    unread_notifications: int
    timestamp: str


def _check_db(db: Session) -> str:
    try:
        db.execute(text("SELECT 1"))
        return "up"
    except Exception:
        return "down"


@router.get("/health", response_model=HealthResponse)
def health(db: Session = Depends(get_db)):
    db_status = _check_db(db)
    return HealthResponse(
        status="healthy" if db_status == "up" else "degraded",
        version="0.1.0",
        timestamp=datetime.now(timezone.utc).isoformat(),
        database=db_status,
    )


@router.get("/admin/stats", response_model=AdminStatsResponse)
def admin_stats(
    db: Session = Depends(get_db),
    admin: User = Depends(require_roles("admin")),
):
    db_status = _check_db(db)
    users = db.query(User).filter(User.deleted_at.is_(None)).count()
    properties = db.query(Property).filter(Property.deleted_at.is_(None)).count()
    leads = db.query(Lead).filter(Lead.deleted_at.is_(None)).count()
    unread = (
        db.query(Notification)
        .filter(
            Notification.user_id == admin.id,
            Notification.read.is_(False),
            Notification.deleted_at.is_(None),
        )
        .count()
    )
    return AdminStatsResponse(
        status="healthy" if db_status == "up" else "degraded",
        database=db_status,
        version="0.1.0",
        users=users,
        properties=properties,
        leads=leads,
        unread_notifications=unread,
        timestamp=datetime.now(timezone.utc).isoformat(),
    )

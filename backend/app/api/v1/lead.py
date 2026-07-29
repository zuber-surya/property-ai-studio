from uuid import UUID

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.api.deps import get_optional_user, require_roles
from app.db.session import get_db
from app.exceptions import NotFoundError
from app.models import User
from app.models.lead import Lead
from app.models.notification import Notification
from app.models.property import Property
from app.schemas.lead import LeadCreate, LeadInDB, LeadUpdate

router = APIRouter()


def _notify_admins_of_lead(db: Session, lead: Lead) -> None:
    admins = (
        db.query(User)
        .filter(User.role == "admin", User.is_active.is_(True), User.deleted_at.is_(None))
        .all()
    )
    for admin in admins:
        db.add(
            Notification(
                user_id=admin.id,
                title="New lead captured",
                message=f"{lead.name} ({lead.email}) submitted an inquiry.",
                type="lead",
                priority="high",
                target_tab="admin-leads",
                property_id=lead.property_id,
                read=False,
            )
        )
    db.commit()


@router.post("", response_model=LeadInDB, status_code=status.HTTP_201_CREATED)
def create_lead(
    body: LeadCreate,
    db: Session = Depends(get_db),
    current_user: User | None = Depends(get_optional_user),
):
    if body.property_id:
        prop = (
            db.query(Property)
            .filter(Property.id == body.property_id, Property.deleted_at.is_(None))
            .first()
        )
        if not prop:
            raise NotFoundError("Property not found")

    lead = Lead(
        name=body.name,
        email=body.email,
        phone=body.phone,
        message=body.message,
        property_id=body.property_id,
        user_id=current_user.id if current_user else None,
        status="New",
    )
    db.add(lead)
    db.commit()
    db.refresh(lead)
    _notify_admins_of_lead(db, lead)
    return lead


@router.get("", response_model=list[LeadInDB])
def list_leads(
    db: Session = Depends(get_db),
    _current_user: User = Depends(require_roles("admin")),
):
    return (
        db.query(Lead)
        .filter(Lead.deleted_at.is_(None))
        .order_by(Lead.created_at.desc())
        .all()
    )


@router.get("/{lead_id}", response_model=LeadInDB)
def get_lead(
    lead_id: UUID,
    db: Session = Depends(get_db),
    _current_user: User = Depends(require_roles("admin")),
):
    lead = (
        db.query(Lead)
        .filter(Lead.id == lead_id, Lead.deleted_at.is_(None))
        .first()
    )
    if not lead:
        raise NotFoundError("Lead not found")
    return lead


@router.put("/{lead_id}", response_model=LeadInDB)
def update_lead(
    lead_id: UUID,
    body: LeadUpdate,
    db: Session = Depends(get_db),
    _current_user: User = Depends(require_roles("admin")),
):
    lead = (
        db.query(Lead)
        .filter(Lead.id == lead_id, Lead.deleted_at.is_(None))
        .first()
    )
    if not lead:
        raise NotFoundError("Lead not found")
    data = body.model_dump(exclude_unset=True)
    for key, value in data.items():
        setattr(lead, key, value)
    db.commit()
    db.refresh(lead)
    return lead

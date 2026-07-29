from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.api.deps import get_current_active_user, require_roles
from app.db.session import get_db
from app.exceptions import NotFoundError
from app.models import User
from app.models.lead import Lead
from app.models.property import Property
from app.schemas.lead import LeadCreate, LeadInDB

router = APIRouter()


@router.post("", response_model=LeadInDB, status_code=status.HTTP_201_CREATED)
def create_lead(
    body: LeadCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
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
        user_id=current_user.id,
        status="New",
    )
    db.add(lead)
    db.commit()
    db.refresh(lead)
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

from typing import Optional
from uuid import UUID

from fastapi import APIRouter, Depends, Query
from pydantic import BaseModel, EmailStr
from sqlalchemy.orm import Session

from app.api.deps import require_roles
from app.db.session import get_db
from app.exceptions import AppException, ForbiddenError, NotFoundError
from app.models import User
from app.schemas.user import User as UserSchema
from app.schemas.user import UserRole

router = APIRouter()


class UserAdminUpdate(BaseModel):
    email: Optional[EmailStr] = None
    role: Optional[UserRole] = None
    is_active: Optional[bool] = None


@router.get("", response_model=list[UserSchema])
def list_users(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=200),
    q: Optional[str] = None,
    role: Optional[UserRole] = None,
    db: Session = Depends(get_db),
    _admin: User = Depends(require_roles("admin")),
):
    query = db.query(User).filter(User.deleted_at.is_(None))
    if q:
        query = query.filter(User.email.ilike(f"%{q}%"))
    if role:
        query = query.filter(User.role == role)
    return query.order_by(User.created_at.desc()).offset(skip).limit(limit).all()


@router.get("/{user_id}", response_model=UserSchema)
def get_user(
    user_id: UUID,
    db: Session = Depends(get_db),
    _admin: User = Depends(require_roles("admin")),
):
    user = (
        db.query(User)
        .filter(User.id == user_id, User.deleted_at.is_(None))
        .first()
    )
    if not user:
        raise NotFoundError("User not found")
    return user


@router.put("/{user_id}", response_model=UserSchema)
def update_user(
    user_id: UUID,
    body: UserAdminUpdate,
    db: Session = Depends(get_db),
    current_admin: User = Depends(require_roles("admin")),
):
    user = (
        db.query(User)
        .filter(User.id == user_id, User.deleted_at.is_(None))
        .first()
    )
    if not user:
        raise NotFoundError("User not found")

    data = body.model_dump(exclude_unset=True)

    if user.id == current_admin.id:
        if "role" in data and data["role"] != current_admin.role:
            raise ForbiddenError("You cannot change your own role")
        if "is_active" in data and data["is_active"] is False:
            raise ForbiddenError("You cannot deactivate your own account")

    if "role" in data and data["role"] == "customer" and user.role == "admin":
        other_admins = (
            db.query(User)
            .filter(
                User.role == "admin",
                User.is_active.is_(True),
                User.deleted_at.is_(None),
                User.id != user.id,
            )
            .count()
        )
        if other_admins == 0:
            raise AppException(
                detail="Cannot demote the last active admin",
                status_code=400,
                code="last_admin",
            )

    for key, value in data.items():
        setattr(user, key, value)
    db.commit()
    db.refresh(user)
    return user

from uuid import UUID

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.api.deps import get_current_active_user
from app.db.session import get_db
from app.exceptions import ConflictError, NotFoundError
from app.models import User
from app.models.favorite import Favorite
from app.models.property import Property
from app.schemas.favorite import FavoriteCreate, FavoriteInDB
from app.schemas.property import PropertyInDBBase

router = APIRouter()


@router.get("", response_model=list[PropertyInDBBase])
def list_favorites(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    rows = (
        db.query(Property)
        .join(Favorite, Favorite.property_id == Property.id)
        .filter(
            Favorite.user_id == current_user.id,
            Favorite.deleted_at.is_(None),
            Property.deleted_at.is_(None),
        )
        .all()
    )
    return rows


@router.post("", response_model=FavoriteInDB, status_code=status.HTTP_201_CREATED)
def add_favorite(
    body: FavoriteCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    prop = (
        db.query(Property)
        .filter(Property.id == body.property_id, Property.deleted_at.is_(None))
        .first()
    )
    if not prop:
        raise NotFoundError("Property not found")

    existing = (
        db.query(Favorite)
        .filter(
            Favorite.user_id == current_user.id,
            Favorite.property_id == body.property_id,
            Favorite.deleted_at.is_(None),
        )
        .first()
    )
    if existing:
        raise ConflictError("Property already favorited")

    fav = Favorite(user_id=current_user.id, property_id=body.property_id)
    db.add(fav)
    db.commit()
    db.refresh(fav)
    return fav


@router.delete("/{property_id}", status_code=status.HTTP_204_NO_CONTENT)
def remove_favorite(
    property_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    fav = (
        db.query(Favorite)
        .filter(
            Favorite.user_id == current_user.id,
            Favorite.property_id == property_id,
            Favorite.deleted_at.is_(None),
        )
        .first()
    )
    if not fav:
        raise NotFoundError("Favorite not found")
    from sqlalchemy import func

    fav.deleted_at = func.now()
    db.commit()
    return None

from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.orm import Session

from app.api.deps import require_roles
from app.container import container
from app.db.session import get_db
from app.exceptions import NotFoundError
from app.models import User
from app.schemas.common import PaginatedResponse
from app.schemas.property import (
    PropertyCreate,
    PropertyUpdate,
    PropertyInDBBase,
    PropertyDetail,
)

router = APIRouter()


@router.post("", response_model=PropertyInDBBase, status_code=status.HTTP_201_CREATED)
def create_property(
    property_in: PropertyCreate,
    db: Session = Depends(get_db),
    _current_user: User = Depends(require_roles("admin")),
):
    service = container.property_service(db)
    return service.create(property_in)


@router.get("", response_model=PaginatedResponse[PropertyInDBBase])
def read_properties(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    q: str | None = Query(None, description="Text search"),
    price_min: float | None = Query(None, ge=0),
    price_max: float | None = Query(None, ge=0),
    bedrooms: int | None = Query(None, ge=0),
    bathrooms: float | None = Query(None, ge=0),
    property_type: str | None = Query(None),
    location: str | None = Query(None),
    sort_by: str = Query("newest", pattern="^(newest|price-asc|price-desc)$"),
    db: Session = Depends(get_db),
):
    service = container.property_service(db)
    items, total = service.search(
        skip=skip,
        limit=limit,
        q=q,
        price_min=price_min,
        price_max=price_max,
        bedrooms=bedrooms,
        bathrooms=bathrooms,
        property_type=property_type,
        location=location,
        sort_by=sort_by,
    )
    return PaginatedResponse(items=items, total=total, skip=skip, limit=limit)


@router.get("/{property_id}", response_model=PropertyDetail)
def read_property(
    property_id: str,
    db: Session = Depends(get_db),
):
    service = container.property_service(db)
    obj = service.get(property_id)
    if not obj:
        raise NotFoundError("Property not found")
    return obj


@router.put("/{property_id}", response_model=PropertyInDBBase)
def update_property(
    property_id: str,
    property_in: PropertyUpdate,
    db: Session = Depends(get_db),
    _current_user: User = Depends(require_roles("admin")),
):
    service = container.property_service(db)
    obj = service.get(property_id)
    if not obj:
        raise NotFoundError("Property not found")
    return service.update(property_id, property_in)


@router.delete("/{property_id}", response_model=PropertyInDBBase)
def delete_property(
    property_id: str,
    db: Session = Depends(get_db),
    _current_user: User = Depends(require_roles("admin")),
):
    service = container.property_service(db)
    obj = service.get(property_id)
    if not obj:
        raise NotFoundError("Property not found")
    service.delete(property_id)
    return obj

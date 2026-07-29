from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from app.db.session import get_db
from app.services.property_amenity_service import PropertyAmenityService
from app.schemas.property_amenity import PropertyAmenityCreate, PropertyAmenityUpdate, PropertyAmenityInDBBase
from app.container import container

router = APIRouter()


@router.post("", response_model=PropertyAmenityInDBBase, status_code=status.HTTP_201_CREATED)
def create_property_amenity(
    amenity_in: PropertyAmenityCreate,
    db: Session = Depends(get_db),
):
    service = container.property_amenity_service(db)
    return service.create(amenity_in)


@router.get("", response_model=list[PropertyAmenityInDBBase])
def read_property_amenities(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
):
    service = container.property_amenity_service(db)
    return service.get_multi(skip=skip, limit=limit)


@router.get("/{amenity_id}", response_model=PropertyAmenityInDBBase)
def read_property_amenity(
    amenity_id: str,
    db: Session = Depends(get_db),
):
    service = container.property_amenity_service(db)
    obj = service.get(amenity_id)
    if not obj:
        raise HTTPException(status_code=404, detail="Property amenity not found")
    return obj


@router.put("/{amenity_id}", response_model=PropertyAmenityInDBBase)
def update_property_amenity(
    amenity_id: str,
    amenity_in: PropertyAmenityUpdate,
    db: Session = Depends(get_db),
):
    service = container.property_amenity_service(db)
    obj = service.get(amenity_id)
    if not obj:
        raise HTTPException(status_code=404, detail="Property amenity not found")
    return service.update(amenity_id, amenity_in)


@router.delete("/{amenity_id}", response_model=PropertyAmenityInDBBase)
def delete_property_amenity(
    amenity_id: str,
    db: Session = Depends(get_db),
):
    service = container.property_amenity_service(db)
    obj = service.get(amenity_id)
    if not obj:
        raise HTTPException(status_code=404, detail="Property amenity not found")
    return service.delete(amenity_id)
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from app.db.session import get_db
from app.services.property_image_service import PropertyImageService
from app.schemas.property_image import PropertyImageCreate, PropertyImageUpdate, PropertyImageInDBBase
from app.container import container

router = APIRouter()


@router.post("", response_model=PropertyImageInDBBase, status_code=status.HTTP_201_CREATED)
def create_property_image(
    image_in: PropertyImageCreate,
    db: Session = Depends(get_db),
):
    service = container.property_image_service(db)
    return service.create(image_in)


@router.get("", response_model=list[PropertyImageInDBBase])
def read_property_images(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
):
    service = container.property_image_service(db)
    return service.get_multi(skip=skip, limit=limit)


@router.get("/{image_id}", response_model=PropertyImageInDBBase)
def read_property_image(
    image_id: str,
    db: Session = Depends(get_db),
):
    service = container.property_image_service(db)
    obj = service.get(image_id)
    if not obj:
        raise HTTPException(status_code=404, detail="Property image not found")
    return obj


@router.put("/{image_id}", response_model=PropertyImageInDBBase)
def update_property_image(
    image_id: str,
    image_in: PropertyImageUpdate,
    db: Session = Depends(get_db),
):
    service = container.property_image_service(db)
    obj = service.get(image_id)
    if not obj:
        raise HTTPException(status_code=404, detail="Property image not found")
    return service.update(image_id, image_in)


@router.delete("/{image_id}", response_model=PropertyImageInDBBase)
def delete_property_image(
    image_id: str,
    db: Session = Depends(get_db),
):
    service = container.property_image_service(db)
    obj = service.get(image_id)
    if not obj:
        raise HTTPException(status_code=404, detail="Property image not found")
    return service.delete(image_id)
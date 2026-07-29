from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from app.db.session import get_db
from app.services.nearby_landmark_service import NearbyLandmarkService
from app.schemas.nearby_landmark import NearbyLandmarkCreate, NearbyLandmarkUpdate, NearbyLandmarkInDBBase
from app.container import container

router = APIRouter()


@router.post("", response_model=NearbyLandmarkInDBBase, status_code=status.HTTP_201_CREATED)
def create_nearby_landmark(
    landmark_in: NearbyLandmarkCreate,
    db: Session = Depends(get_db),
):
    service = container.nearby_landmark_service(db)
    return service.create(landmark_in)


@router.get("", response_model=list[NearbyLandmarkInDBBase])
def read_nearby_landmarks(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
):
    service = container.nearby_landmark_service(db)
    return service.get_multi(skip=skip, limit=limit)


@router.get("/{landmark_id}", response_model=NearbyLandmarkInDBBase)
def read_nearby_landmark(
    landmark_id: str,
    db: Session = Depends(get_db),
):
    service = container.nearby_landmark_service(db)
    obj = service.get(landmark_id)
    if not obj:
        raise HTTPException(status_code=404, detail="Nearby landmark not found")
    return obj


@router.put("/{landmark_id}", response_model=NearbyLandmarkInDBBase)
def update_nearby_landmark(
    landmark_id: str,
    landmark_in: NearbyLandmarkUpdate,
    db: Session = Depends(get_db),
):
    service = container.nearby_landmark_service(db)
    obj = service.get(landmark_id)
    if not obj:
        raise HTTPException(status_code=404, detail="Nearby landmark not found")
    return service.update(landmark_id, landmark_in)


@router.delete("/{landmark_id}", response_model=NearbyLandmarkInDBBase)
def delete_nearby_landmark(
    landmark_id: str,
    db: Session = Depends(get_db),
):
    service = container.nearby_landmark_service(db)
    obj = service.get(landmark_id)
    if not obj:
        raise HTTPException(status_code=404, detail="Nearby landmark not found")
    return service.delete(landmark_id)
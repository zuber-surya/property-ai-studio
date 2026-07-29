from pydantic import BaseModel, Field
from typing import Optional
from uuid import UUID
from datetime import datetime


class NearbyLandmarkBase(BaseModel):
    name: str
    distance: str  # e.g., "0.2 miles"
    category: str  # e.g., "school", "park", "shopping"


class NearbyLandmarkCreate(NearbyLandmarkBase):
    property_id: UUID


class NearbyLandmarkUpdate(NearbyLandmarkBase):
    name: Optional[str] = None
    distance: Optional[str] = None
    category: Optional[str] = None


class NearbyLandmarkInDBBase(NearbyLandmarkBase):
    id: UUID
    created_at: datetime
    updated_at: Optional[datetime] = None
    deleted_at: Optional[datetime] = None

    class Config:
        orm_mode = True


class NearbyLandmark(NearbyLandmarkInDBBase):
    pass
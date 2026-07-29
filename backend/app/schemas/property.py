from datetime import datetime
from typing import List, Optional
from uuid import UUID

from pydantic import BaseModel, Field


class PropertyBase(BaseModel):
    title: str
    price: float = Field(..., gt=0)
    address: str
    city: str
    state: str
    location_tag: str
    bedrooms: int = Field(..., ge=0)
    bathrooms: float = Field(..., ge=0)
    sqft: int = Field(..., gt=0)
    image: str
    property_type: str
    description: str
    featured: bool = False
    floor_plan_available: bool = False
    estimated_monthly: Optional[float] = None
    lat: Optional[float] = None
    lng: Optional[float] = None
    agent_id: Optional[UUID] = None


class PropertyCreate(PropertyBase):
    pass


class PropertyUpdate(BaseModel):
    title: Optional[str] = None
    price: Optional[float] = Field(None, gt=0)
    address: Optional[str] = None
    city: Optional[str] = None
    state: Optional[str] = None
    location_tag: Optional[str] = None
    bedrooms: Optional[int] = Field(None, ge=0)
    bathrooms: Optional[float] = Field(None, ge=0)
    sqft: Optional[int] = Field(None, gt=0)
    image: Optional[str] = None
    property_type: Optional[str] = None
    description: Optional[str] = None
    featured: Optional[bool] = None
    floor_plan_available: Optional[bool] = None
    estimated_monthly: Optional[float] = None
    lat: Optional[float] = None
    lng: Optional[float] = None
    agent_id: Optional[UUID] = None


class PropertyImageBrief(BaseModel):
    id: UUID
    url: str
    is_primary: bool = False

    class Config:
        from_attributes = True


class PropertyAmenityBrief(BaseModel):
    id: UUID
    name: str

    class Config:
        from_attributes = True


class NearbyLandmarkBrief(BaseModel):
    id: UUID
    name: str
    distance: str
    category: str

    class Config:
        from_attributes = True


class PropertyInDBBase(PropertyBase):
    id: UUID
    price_display: Optional[str] = None
    sqft_display: Optional[str] = None
    match_score: Optional[int] = None
    created_at: datetime
    updated_at: Optional[datetime] = None
    deleted_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class Property(PropertyInDBBase):
    pass


class PropertyDetail(PropertyInDBBase):
    property_images: List[PropertyImageBrief] = []
    property_amenities: List[PropertyAmenityBrief] = []
    nearby_landmarks: List[NearbyLandmarkBrief] = []

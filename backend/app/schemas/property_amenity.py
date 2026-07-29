from pydantic import BaseModel, Field
from typing import Optional
from uuid import UUID
from datetime import datetime


class PropertyAmenityBase(BaseModel):
    name: str


class PropertyAmenityCreate(PropertyAmenityBase):
    property_id: UUID


class PropertyAmenityUpdate(BaseModel):
    name: Optional[str] = None
    property_id: Optional[UUID] = None


class PropertyAmenityInDBBase(PropertyAmenityBase):
    id: UUID
    created_at: datetime
    updated_at: Optional[datetime] = None
    deleted_at: Optional[datetime] = None

    class Config:
        orm_mode = True


class PropertyAmenity(PropertyAmenityInDBBase):
    pass
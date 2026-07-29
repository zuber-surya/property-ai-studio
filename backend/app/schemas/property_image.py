from datetime import datetime
from typing import Optional
from uuid import UUID

from pydantic import BaseModel


class PropertyImageBase(BaseModel):
    url: str
    is_primary: bool = False


class PropertyImageCreate(PropertyImageBase):
    property_id: UUID


class PropertyImageUpdate(BaseModel):
    url: Optional[str] = None
    is_primary: Optional[bool] = None
    property_id: Optional[UUID] = None


class PropertyImageInDBBase(PropertyImageBase):
    id: UUID
    property_id: UUID
    created_at: datetime
    updated_at: Optional[datetime] = None
    deleted_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class PropertyImage(PropertyImageInDBBase):
    pass

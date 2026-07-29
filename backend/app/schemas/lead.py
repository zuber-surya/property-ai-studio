from datetime import datetime
from typing import Optional
from uuid import UUID

from pydantic import BaseModel, EmailStr


class LeadCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    message: Optional[str] = None
    property_id: Optional[UUID] = None


class LeadInDB(BaseModel):
    id: UUID
    name: str
    email: EmailStr
    phone: Optional[str] = None
    message: Optional[str] = None
    status: str
    property_id: Optional[UUID] = None
    user_id: Optional[UUID] = None
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

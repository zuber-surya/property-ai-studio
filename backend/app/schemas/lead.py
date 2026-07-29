from datetime import datetime
from typing import Literal, Optional
from uuid import UUID

from pydantic import BaseModel, EmailStr

LeadStatus = Literal["New", "Qualified", "Showing", "Offer", "Closed"]


class LeadCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    message: Optional[str] = None
    property_id: Optional[UUID] = None


class LeadUpdate(BaseModel):
    status: Optional[LeadStatus] = None
    name: Optional[str] = None
    email: Optional[EmailStr] = None
    phone: Optional[str] = None
    message: Optional[str] = None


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

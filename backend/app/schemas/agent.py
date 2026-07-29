from pydantic import BaseModel, EmailStr, Field
from typing import Optional
from uuid import UUID
from datetime import datetime


class AgentBase(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    is_active: bool = True
    profile_image: Optional[str] = None


class AgentCreate(AgentBase):
    pass


class AgentUpdate(AgentBase):
    name: Optional[str] = None
    email: Optional[EmailStr] = None
    phone: Optional[str] = None
    is_active: Optional[bool] = None
    profile_image: Optional[str] = None


class AgentInDBBase(AgentBase):
    id: UUID
    is_active: bool
    created_at: datetime
    updated_at: datetime
    deleted_at: Optional[datetime] = None

    class Config:
        orm_mode = True


class Agent(AgentInDBBase):
    pass
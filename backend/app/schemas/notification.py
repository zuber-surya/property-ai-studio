from datetime import datetime
from typing import Optional
from uuid import UUID

from pydantic import BaseModel


class NotificationInDB(BaseModel):
    id: UUID
    user_id: UUID
    title: str
    message: str
    type: str
    read: bool
    priority: Optional[str] = None
    target_tab: Optional[str] = None
    property_id: Optional[UUID] = None
    created_at: datetime

    class Config:
        from_attributes = True

from datetime import datetime
from uuid import UUID

from pydantic import BaseModel


class FavoriteCreate(BaseModel):
    property_id: UUID


class FavoriteInDB(BaseModel):
    id: UUID
    user_id: UUID
    property_id: UUID
    created_at: datetime

    class Config:
        from_attributes = True

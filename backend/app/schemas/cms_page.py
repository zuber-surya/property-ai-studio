from datetime import datetime
from typing import Optional
from uuid import UUID

from pydantic import BaseModel, Field


class CmsPageBase(BaseModel):
    slug: str = Field(..., min_length=1, max_length=100, pattern=r"^[a-z0-9-]+$")
    title: str = Field(..., min_length=1, max_length=200)
    body: str = ""
    published: bool = False


class CmsPageCreate(CmsPageBase):
    pass


class CmsPageUpdate(BaseModel):
    slug: Optional[str] = Field(None, min_length=1, max_length=100, pattern=r"^[a-z0-9-]+$")
    title: Optional[str] = Field(None, min_length=1, max_length=200)
    body: Optional[str] = None
    published: Optional[bool] = None


class CmsPageInDB(CmsPageBase):
    id: UUID
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

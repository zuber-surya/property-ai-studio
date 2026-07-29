from sqlalchemy import Boolean, Column, String, Text

from app.db.base import Base, AuditMixin


class CmsPage(Base, AuditMixin):
    __tablename__ = "cms_pages"

    slug = Column(String, unique=True, index=True, nullable=False)
    title = Column(String, nullable=False)
    body = Column(Text, nullable=False, default="")
    published = Column(Boolean, nullable=False, default=False, server_default="false")

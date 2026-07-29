from sqlalchemy import Column, String, Integer, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from app.db.base import Base, AuditMixin
from sqlalchemy.dialects.postgresql import UUID
import uuid


class PropertyImage(Base, AuditMixin):
    __tablename__ = "property_images"

    url = Column(String, nullable=False)
    is_primary = Column(Boolean, default=False)

    # Foreign keys
    property_id = Column(UUID(as_uuid=True), ForeignKey("properties.id"), nullable=False)

    # Relationships
    property = relationship("Property", back_populates="property_images")
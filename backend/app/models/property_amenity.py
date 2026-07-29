from sqlalchemy import Column, String, ForeignKey
from sqlalchemy.orm import relationship
from app.db.base import Base, AuditMixin
from sqlalchemy.dialects.postgresql import UUID
import uuid


class PropertyAmenity(Base, AuditMixin):
    __tablename__ = "property_amenities"

    name = Column(String, nullable=False)

    # Foreign keys
    property_id = Column(UUID(as_uuid=True), ForeignKey("properties.id"), nullable=False)

    # Relationships
    property = relationship("Property", back_populates="property_amenities")
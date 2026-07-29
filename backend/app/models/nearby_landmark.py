from sqlalchemy import Column, String, Float, ForeignKey
from sqlalchemy.orm import relationship
from app.db.base import Base, AuditMixin
from sqlalchemy.dialects.postgresql import UUID
import uuid


class NearbyLandmark(Base, AuditMixin):
    __tablename__ = "nearby_landmarks"

    name = Column(String, nullable=False)
    distance = Column(String, nullable=False)  # e.g., "0.2 miles"
    category = Column(String, nullable=False)  # e.g., "school", "park", "shopping"

    # Foreign keys
    property_id = Column(UUID(as_uuid=True), ForeignKey("properties.id"), nullable=False)

    # Relationships
    property = relationship("Property", back_populates="nearby_landmarks")
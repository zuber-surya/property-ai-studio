from sqlalchemy import Column, String, Integer, Float, Boolean, Text, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from app.db.base import Base, AuditMixin
from sqlalchemy.dialects.postgresql import UUID
import uuid


class Property(Base, AuditMixin):
    __tablename__ = "properties"

    title = Column(String, index=True)
    price = Column(Float, nullable=False)
    price_display = Column(String, nullable=True)
    estimated_monthly = Column(Float, nullable=True)
    address = Column(String, nullable=False)
    city = Column(String, index=True, nullable=True)
    state = Column(String, index=True, nullable=True)
    location_tag = Column(String, index=True, nullable=True)
    bedrooms = Column(Integer, nullable=True)
    bathrooms = Column(Float, nullable=True)
    sqft = Column(Integer, nullable=True)
    sqft_display = Column(String, nullable=True)
    image = Column(String, nullable=True)
    match_score = Column(Integer, nullable=True)
    featured = Column(Boolean, default=False)
    property_type = Column(String, nullable=True)
    description = Column(Text, nullable=True)
    floor_plan_available = Column(Boolean, default=False)

    # Foreign keys
    agent_id = Column(UUID(as_uuid=True), ForeignKey("agents.id"))

    # Coordinates
    lat = Column(Float, nullable=True)
    lng = Column(Float, nullable=True)

    # Relationships
    agent = relationship("Agent", back_populates="properties")
    property_images = relationship("PropertyImage", back_populates="property")
    property_amenities = relationship("PropertyAmenity", back_populates="property")
    nearby_landmarks = relationship("NearbyLandmark", back_populates="property")
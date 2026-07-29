from sqlalchemy import Column, String, Boolean, DateTime
from sqlalchemy.orm import relationship
from app.db.base import Base, AuditMixin
from sqlalchemy.dialects.postgresql import UUID
import uuid


class Agent(Base, AuditMixin):
    __tablename__ = "agents"

    name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    phone = Column(String, nullable=True)
    is_active = Column(Boolean, default=True, nullable=False)
    profile_image = Column(String, nullable=True)

    # Relationships
    properties = relationship("Property", back_populates="agent")
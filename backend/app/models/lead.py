from sqlalchemy import Column, String, Text, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship

from app.db.base import Base, AuditMixin


class Lead(Base, AuditMixin):
    __tablename__ = "leads"

    name = Column(String, nullable=False)
    email = Column(String, nullable=False, index=True)
    phone = Column(String, nullable=True)
    message = Column(Text, nullable=True)
    status = Column(String, nullable=False, default="New", server_default="New")
    property_id = Column(UUID(as_uuid=True), ForeignKey("properties.id"), nullable=True)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=True)

    property = relationship("Property")
    user = relationship("User")

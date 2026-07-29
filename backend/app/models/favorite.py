from sqlalchemy import Column, String, ForeignKey, UniqueConstraint
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship

from app.db.base import Base, AuditMixin


class Favorite(Base, AuditMixin):
    __tablename__ = "favorites"
    __table_args__ = (
        UniqueConstraint("user_id", "property_id", name="uq_favorites_user_property"),
    )

    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False, index=True)
    property_id = Column(
        UUID(as_uuid=True), ForeignKey("properties.id"), nullable=False, index=True
    )

    user = relationship("User")
    property = relationship("Property")

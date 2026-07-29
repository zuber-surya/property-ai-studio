from typing import List, Optional, Tuple

from sqlalchemy.orm import Session

from app.models.property import Property
from app.repositories.base import BaseRepository


class PropertyRepository(BaseRepository[Property]):
    def __init__(self, db: Session):
        super().__init__(Property, db)

    def search(
        self,
        *,
        skip: int = 0,
        limit: int = 20,
        q: Optional[str] = None,
        price_min: Optional[float] = None,
        price_max: Optional[float] = None,
        bedrooms: Optional[int] = None,
        bathrooms: Optional[float] = None,
        property_type: Optional[str] = None,
        location: Optional[str] = None,
        sort_by: str = "newest",
    ) -> Tuple[List[Property], int]:
        query = self._db.query(Property).filter(Property.deleted_at.is_(None))

        if q:
            like = f"%{q}%"
            query = query.filter(
                (Property.title.ilike(like))
                | (Property.description.ilike(like))
                | (Property.address.ilike(like))
            )
        if price_min is not None:
            query = query.filter(Property.price >= price_min)
        if price_max is not None:
            query = query.filter(Property.price <= price_max)
        if bedrooms is not None:
            query = query.filter(Property.bedrooms >= bedrooms)
        if bathrooms is not None:
            query = query.filter(Property.bathrooms >= bathrooms)
        if property_type:
            query = query.filter(Property.property_type == property_type)
        if location:
            like = f"%{location}%"
            query = query.filter(
                (Property.city.ilike(like))
                | (Property.state.ilike(like))
                | (Property.location_tag.ilike(like))
            )

        if sort_by == "price-asc":
            query = query.order_by(Property.price.asc())
        elif sort_by == "price-desc":
            query = query.order_by(Property.price.desc())
        else:
            query = query.order_by(Property.created_at.desc())

        total = query.count()
        items = query.offset(skip).limit(limit).all()
        return items, total

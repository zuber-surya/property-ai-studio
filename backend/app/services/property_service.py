from typing import List, Optional, Tuple

from sqlalchemy.orm import Session

from app.models.property import Property
from app.repositories.property_repository import PropertyRepository
from app.schemas.property import PropertyCreate, PropertyUpdate
from app.services.base import BaseService


def _format_price(price: float) -> str:
    return f"${price:,.0f}"


def _format_sqft(sqft: int) -> str:
    return f"{sqft:,} sqft"


class PropertyService(BaseService[Property, PropertyCreate, PropertyUpdate]):
    def __init__(self, db: Session):
        repository = PropertyRepository(db)
        super().__init__(repository)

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
        return self.repository.search(
            skip=skip,
            limit=limit,
            q=q,
            price_min=price_min,
            price_max=price_max,
            bedrooms=bedrooms,
            bathrooms=bathrooms,
            property_type=property_type,
            location=location,
            sort_by=sort_by,
        )

    def create(self, obj_in: PropertyCreate) -> Property:
        data = obj_in.model_dump()
        data["price_display"] = _format_price(data["price"])
        data["sqft_display"] = _format_sqft(data["sqft"])
        if data.get("estimated_monthly") is None:
            data["estimated_monthly"] = round(data["price"] * 0.0045, 2)
        data.setdefault("match_score", 0)
        return self.repository.create(data)

    def update(self, id: any, obj_in: PropertyUpdate) -> Optional[Property]:
        data = obj_in.model_dump(exclude_unset=True)
        if "price" in data:
            data["price_display"] = _format_price(data["price"])
        if "sqft" in data:
            data["sqft_display"] = _format_sqft(data["sqft"])
        return self.repository.update(id, data)

    def delete(self, id: any) -> Optional[Property]:
        obj = self.repository.get(id)
        if obj:
            self.repository.delete(id)
            return obj
        return None

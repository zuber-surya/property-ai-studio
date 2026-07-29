from typing import Optional
from app.schemas.property_amenity import PropertyAmenityCreate, PropertyAmenityUpdate
from app.models.property_amenity import PropertyAmenity
from app.repositories.property_amenities_repository import PropertyAmenitiesRepository
from app.services.base import BaseService
from sqlalchemy.orm import Session


class PropertyAmenityService(BaseService[PropertyAmenity, PropertyAmenityCreate, PropertyAmenityUpdate]):
    def __init__(self, db: Session):
        repository = PropertyAmenitiesRepository(db)
        super().__init__(repository)

    def delete(self, id: any) -> Optional[PropertyAmenity]:
        obj = self.repository.get(id)
        if obj:
            self.repository.delete(id)
            return obj
        return None

    # Add any property amenity-specific business logic here
from app.repositories.base import BaseRepository
from app.models.property_amenity import PropertyAmenity
from sqlalchemy.orm import Session


class PropertyAmenitiesRepository(BaseRepository[PropertyAmenity]):
    def __init__(self, db: Session):
        super().__init__(PropertyAmenity, db)

    # Add any property amenities-specific methods here
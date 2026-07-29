from app.repositories.base import BaseRepository
from app.models.property_image import PropertyImage
from sqlalchemy.orm import Session


class PropertyImageRepository(BaseRepository[PropertyImage]):
    def __init__(self, db: Session):
        super().__init__(PropertyImage, db)

    # Add any property image-specific methods here
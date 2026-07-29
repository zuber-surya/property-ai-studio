from typing import Optional
from app.schemas.property_image import PropertyImageCreate, PropertyImageUpdate
from app.models.property_image import PropertyImage
from app.repositories.property_image_repository import PropertyImageRepository
from app.services.base import BaseService
from sqlalchemy.orm import Session


class PropertyImageService(BaseService[PropertyImage, PropertyImageCreate, PropertyImageUpdate]):
    def __init__(self, db: Session):
        repository = PropertyImageRepository(db)
        super().__init__(repository)

    def delete(self, id: any) -> Optional[PropertyImage]:
        obj = self.repository.get(id)
        if obj:
            self.repository.delete(id)
            return obj
        return None

    # Add any property image-specific business logic here
from typing import Optional
from app.schemas.nearby_landmark import NearbyLandmarkCreate, NearbyLandmarkUpdate
from app.models.nearby_landmark import NearbyLandmark
from app.repositories.nearby_landmark_repository import NearbyLandmarkRepository
from app.services.base import BaseService
from sqlalchemy.orm import Session


class NearbyLandmarkService(BaseService[NearbyLandmark, NearbyLandmarkCreate, NearbyLandmarkUpdate]):
    def __init__(self, db: Session):
        repository = NearbyLandmarkRepository(db)
        super().__init__(repository)

    def delete(self, id: any) -> Optional[NearbyLandmark]:
        obj = self.repository.get(id)
        if obj:
            self.repository.delete(id)
            return obj
        return None

    # Add any nearby landmark-specific business logic here
from app.repositories.base import BaseRepository
from app.models.nearby_landmark import NearbyLandmark
from sqlalchemy.orm import Session


class NearbyLandmarkRepository(BaseRepository[NearbyLandmark]):
    def __init__(self, db: Session):
        super().__init__(NearbyLandmark, db)

    # Add any nearby landmark-specific methods here
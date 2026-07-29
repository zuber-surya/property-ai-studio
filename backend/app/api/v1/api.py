from fastapi import APIRouter

from .auth import router as auth_router
from .property import router as property_router
from .agent import router as agent_router
from .property_amenity import router as property_amenity_router
from .nearby_landmark import router as nearby_landmark_router
from .property_image import router as property_image_router
from .favorite import router as favorite_router
from .lead import router as lead_router

api_router = APIRouter()

api_router.include_router(auth_router, prefix="/auth", tags=["auth"])
api_router.include_router(property_router, prefix="/properties", tags=["properties"])
api_router.include_router(agent_router, prefix="/agents", tags=["agents"])
api_router.include_router(
    property_amenity_router, prefix="/property-amenities", tags=["property-amenities"]
)
api_router.include_router(
    nearby_landmark_router, prefix="/nearby-landmarks", tags=["nearby-landmarks"]
)
api_router.include_router(
    property_image_router, prefix="/property-images", tags=["property-images"]
)
api_router.include_router(favorite_router, prefix="/favorites", tags=["favorites"])
api_router.include_router(lead_router, prefix="/leads", tags=["leads"])

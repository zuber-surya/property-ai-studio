from fastapi import APIRouter

from .auth import router as auth_router
from .property import router as property_router
from .agent import router as agent_router
from .property_amenity import router as property_amenity_router
from .nearby_landmark import router as nearby_landmark_router
from .property_image import router as property_image_router
from .favorite import router as favorite_router
from .lead import router as lead_router
from .ai import router as ai_router
from .notification import router as notification_router
from .users import router as users_router
from .cms import router as cms_router, public_router as cms_public_router
from .health import router as health_router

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
api_router.include_router(ai_router, prefix="/ai", tags=["ai"])
api_router.include_router(
    notification_router, prefix="/notifications", tags=["notifications"]
)
api_router.include_router(users_router, prefix="/users", tags=["users"])
api_router.include_router(cms_router, prefix="/cms/pages", tags=["cms"])
api_router.include_router(cms_public_router, prefix="/pages", tags=["pages"])
api_router.include_router(health_router, tags=["health"])

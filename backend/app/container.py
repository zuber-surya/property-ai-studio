from dependency_injector import containers, providers

from app.services.agent_service import AgentService
from app.services.nearby_landmark_service import NearbyLandmarkService
from app.services.property_amenity_service import PropertyAmenityService
from app.services.property_image_service import PropertyImageService
from app.services.property_service import PropertyService


class Container(containers.DeclarativeContainer):
    property_service = providers.Factory(lambda session: PropertyService(session))
    agent_service = providers.Factory(lambda session: AgentService(session))
    property_amenity_service = providers.Factory(
        lambda session: PropertyAmenityService(session)
    )
    nearby_landmark_service = providers.Factory(
        lambda session: NearbyLandmarkService(session)
    )
    property_image_service = providers.Factory(
        lambda session: PropertyImageService(session)
    )


container = Container()

from typing import Optional
from app.schemas.agent import AgentCreate, AgentUpdate
from app.models.agent import Agent
from app.repositories.agent_repository import AgentRepository
from app.services.base import BaseService
from sqlalchemy.orm import Session


class AgentService(BaseService[Agent, AgentCreate, AgentUpdate]):
    def __init__(self, db: Session):
        repository = AgentRepository(db)
        super().__init__(repository)

    def delete(self, id: any) -> Optional[Agent]:
        obj = self.repository.get(id)
        if obj:
            self.repository.delete(id)
            return obj
        return None

    # Add any agent-specific business logic here
from app.repositories.base import BaseRepository
from app.models.agent import Agent
from sqlalchemy.orm import Session


class AgentRepository(BaseRepository[Agent]):
    def __init__(self, db: Session):
        super().__init__(Agent, db)

    # Add any agent-specific query methods here
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.api.deps import require_roles
from app.container import container
from app.db.session import get_db
from app.models import User
from app.schemas.agent import AgentCreate, AgentUpdate, AgentInDBBase

router = APIRouter()


@router.post("", response_model=AgentInDBBase, status_code=status.HTTP_201_CREATED)
def create_agent(
    agent_in: AgentCreate,
    db: Session = Depends(get_db),
    _admin: User = Depends(require_roles("admin")),
):
    service = container.agent_service(db)
    return service.create(agent_in)


@router.get("", response_model=list[AgentInDBBase])
def read_agents(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
):
    service = container.agent_service(db)
    return service.get_multi(skip=skip, limit=limit)


@router.get("/{agent_id}", response_model=AgentInDBBase)
def read_agent(
    agent_id: str,
    db: Session = Depends(get_db),
):
    service = container.agent_service(db)
    obj = service.get(agent_id)
    if not obj:
        raise HTTPException(status_code=404, detail="Agent not found")
    return obj


@router.put("/{agent_id}", response_model=AgentInDBBase)
def update_agent(
    agent_id: str,
    agent_in: AgentUpdate,
    db: Session = Depends(get_db),
    _admin: User = Depends(require_roles("admin")),
):
    service = container.agent_service(db)
    obj = service.get(agent_id)
    if not obj:
        raise HTTPException(status_code=404, detail="Agent not found")
    return service.update(agent_id, agent_in)


@router.delete("/{agent_id}", response_model=AgentInDBBase)
def delete_agent(
    agent_id: str,
    db: Session = Depends(get_db),
    _admin: User = Depends(require_roles("admin")),
):
    service = container.agent_service(db)
    obj = service.get(agent_id)
    if not obj:
        raise HTTPException(status_code=404, detail="Agent not found")
    return service.delete(agent_id)
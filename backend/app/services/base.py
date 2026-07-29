from typing import Generic, TypeVar, Type, List, Optional
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.repositories.base import BaseRepository

ModelType = TypeVar("ModelType")
CreateSchemaType = TypeVar("CreateSchemaType", bound=BaseModel)
UpdateSchemaType = TypeVar("UpdateSchemaType", bound=BaseModel)


class BaseService(Generic[ModelType, CreateSchemaType, UpdateSchemaType]):
    def __init__(self, repository: BaseRepository[ModelType]):
        self.repository = repository

    def get(self, id: any) -> Optional[ModelType]:
        return self.repository.get(id)

    def get_multi(self, skip: int = 0, limit: int = 100) -> List[ModelType]:
        return self.repository.get_multi(skip=skip, limit=limit)

    def create(self, obj_in: CreateSchemaType) -> ModelType:
        obj_in_data = obj_in.model_dump()
        return self.repository.create(obj_in_data)

    def update(self, id: any, obj_in: UpdateSchemaType) -> Optional[ModelType]:
        obj_in_data = obj_in.model_dump(exclude_unset=True)
        return self.repository.update(id, obj_in_data)

    def delete(self, id: int) -> bool:
        return self.repository.delete(id)
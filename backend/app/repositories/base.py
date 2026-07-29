from typing import Type, List, Optional, TypeVar, Generic
from sqlalchemy.orm import Session
from sqlalchemy import select, func

ModelType = TypeVar("ModelType")


class BaseRepository(Generic[ModelType]):
    def __init__(self, model: Type[ModelType], db: Session):
        self._model = model
        self._db = db

    def get(self, id: any) -> Optional[ModelType]:
        return self._db.query(self._model).filter(self._model.id == id).filter(self._model.deleted_at == None).first()

    def get_multi(self, skip: int = 0, limit: int = 100) -> List[ModelType]:
        return self._db.query(self._model).filter(self._model.deleted_at == None).offset(skip).limit(limit).all()

    def create(self, obj_in: dict) -> ModelType:
        db_obj = self._model(**obj_in)
        self._db.add(db_obj)
        self._db.commit()
        self._db.refresh(db_obj)
        return db_obj

    def update(self, id: any, obj_in: dict) -> Optional[ModelType]:
        db_obj = self.get(id)
        if db_obj:
            for field, value in obj_in.items():
                setattr(db_obj, field, value)
            self._db.commit()
            self._db.refresh(db_obj)
            return db_obj
        return None

    def delete(self, id: any) -> bool:
        obj = self.get(id)
        if obj:
            # Soft delete: set deleted_at to current timestamp
            obj.deleted_at = func.now()
            self._db.commit()
            self._db.refresh(obj)
            return True
        return False

    def count(self) -> int:
        return self._db.query(self._model).filter(self._model.deleted_at == None).count()
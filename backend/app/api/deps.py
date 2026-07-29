from typing import Callable, List, Optional

from fastapi import Depends
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session

from app.core.security import decode_token
from app.db.session import get_db
from app.exceptions import ForbiddenError, UnauthorizedError
from app.models import User

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/v1/auth/login")
oauth2_scheme_optional = OAuth2PasswordBearer(
    tokenUrl="/api/v1/auth/login", auto_error=False
)


def get_current_user(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db),
) -> User:
    try:
        payload = decode_token(token)
        user_id = payload.get("sub")
        if user_id is None:
            raise UnauthorizedError("Could not validate credentials")
    except UnauthorizedError:
        raise
    except Exception:
        raise UnauthorizedError("Could not validate credentials")

    user = (
        db.query(User)
        .filter(User.id == user_id, User.deleted_at.is_(None))
        .first()
    )
    if user is None:
        raise UnauthorizedError("Could not validate credentials")
    return user


def get_current_active_user(
    current_user: User = Depends(get_current_user),
) -> User:
    if not current_user.is_active:
        raise ForbiddenError("Inactive user")
    return current_user


def get_optional_user(
    token: Optional[str] = Depends(oauth2_scheme_optional),
    db: Session = Depends(get_db),
) -> Optional[User]:
    if not token:
        return None
    try:
        payload = decode_token(token)
        user_id = payload.get("sub")
        if user_id is None:
            return None
    except Exception:
        return None

    user = (
        db.query(User)
        .filter(User.id == user_id, User.deleted_at.is_(None), User.is_active.is_(True))
        .first()
    )
    return user


def require_roles(*roles: str) -> Callable:
    """Dependency factory: allow only users whose role is in `roles`."""

    allowed: List[str] = list(roles)

    def _checker(current_user: User = Depends(get_current_active_user)) -> User:
        if current_user.role not in allowed:
            raise ForbiddenError("Not enough permissions")
        return current_user

    return _checker

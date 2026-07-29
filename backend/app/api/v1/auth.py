from datetime import timedelta

from fastapi import APIRouter, Depends
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session

from app.api.deps import get_current_active_user
from app.core.config import settings
from app.core.security import (
    create_access_token,
    create_refresh_token,
    decode_token,
    hash_password,
    verify_password,
)
from app.db.session import get_db
from app.exceptions import ConflictError, UnauthorizedError
from app.models import User
from app.schemas import user

router = APIRouter()


@router.post("/register", response_model=user.User)
def register(user_in: user.UserCreate, db: Session = Depends(get_db)):
    existing_user = db.query(User).filter(User.email == user_in.email).first()
    if existing_user:
        raise ConflictError("Email already registered")

    # Public registration always creates customer; admin must be seeded/promoted
    db_user = User(
        email=user_in.email,
        password_hash=hash_password(user_in.password),
        role="customer",
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user


@router.post("/login", response_model=user.Token)
def login(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(get_db),
):
    db_user = db.query(User).filter(User.email == form_data.username).first()
    if not db_user or not verify_password(form_data.password, db_user.password_hash):
        raise UnauthorizedError("Incorrect email or password")
    if not db_user.is_active:
        raise UnauthorizedError("Inactive user")

    access_token = create_access_token(
        data={"sub": str(db_user.id), "role": db_user.role},
        expires_delta=timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES),
    )
    refresh_token = create_refresh_token(
        data={"sub": str(db_user.id), "role": db_user.role}
    )
    return {
        "access_token": access_token,
        "refresh_token": refresh_token,
        "token_type": "bearer",
    }


@router.post("/refresh", response_model=user.Token)
def refresh_token(body: user.TokenRefresh, db: Session = Depends(get_db)):
    try:
        payload = decode_token(body.refresh_token)
        if payload.get("type") != "refresh":
            raise UnauthorizedError("Invalid refresh token")
        user_id = payload.get("sub")
        if user_id is None:
            raise UnauthorizedError("Invalid refresh token")
    except UnauthorizedError:
        raise
    except Exception:
        raise UnauthorizedError("Invalid refresh token")

    db_user = (
        db.query(User)
        .filter(User.id == user_id, User.deleted_at.is_(None))
        .first()
    )
    if not db_user or not db_user.is_active:
        raise UnauthorizedError("User not found")

    return {
        "access_token": create_access_token(
            data={"sub": str(db_user.id), "role": db_user.role},
            expires_delta=timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES),
        ),
        "refresh_token": create_refresh_token(
            data={"sub": str(db_user.id), "role": db_user.role}
        ),
        "token_type": "bearer",
    }


@router.get("/me", response_model=user.User)
def read_me(current_user: User = Depends(get_current_active_user)):
    return current_user


@router.post("/logout")
def logout():
    return {"message": "Successfully logged out"}

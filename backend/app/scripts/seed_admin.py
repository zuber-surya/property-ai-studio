"""Seed a default admin user for local/demo environments."""

from __future__ import annotations

import os
import sys

from sqlalchemy.orm import Session

from app.core.security import hash_password
from app.db.session import SessionLocal
from app.models import User


def seed_admin(db: Session | None = None) -> None:
    email = os.getenv("ADMIN_EMAIL", "admin@example.com").strip().lower()
    password = os.getenv("ADMIN_PASSWORD", "Admin123!")
    own_session = db is None
    session = db or SessionLocal()
    try:
        user = session.query(User).filter(User.email == email).first()
        if user:
            changed = False
            if user.role != "admin":
                user.role = "admin"
                changed = True
            if not user.is_active:
                user.is_active = True
                changed = True
            if changed:
                session.commit()
                print(f"Updated existing user to admin: {email}")
            else:
                print(f"Admin already present: {email}")
            return

        session.add(
            User(
                email=email,
                password_hash=hash_password(password),
                role="admin",
                is_active=True,
            )
        )
        session.commit()
        print(f"Created admin user: {email}")
    finally:
        if own_session:
            session.close()


if __name__ == "__main__":
    try:
        seed_admin()
    except Exception as exc:
        print(f"seed_admin failed: {exc}", file=sys.stderr)
        sys.exit(1)

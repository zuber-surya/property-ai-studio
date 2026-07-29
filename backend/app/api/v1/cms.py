from uuid import UUID

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.api.deps import require_roles
from app.db.session import get_db
from app.exceptions import ConflictError, NotFoundError
from app.models import User
from app.models.cms_page import CmsPage
from app.schemas.cms_page import CmsPageCreate, CmsPageInDB, CmsPageUpdate

router = APIRouter()


@router.get("", response_model=list[CmsPageInDB])
def list_pages_admin(
    db: Session = Depends(get_db),
    _admin: User = Depends(require_roles("admin")),
):
    return (
        db.query(CmsPage)
        .filter(CmsPage.deleted_at.is_(None))
        .order_by(CmsPage.slug.asc())
        .all()
    )


@router.post("", response_model=CmsPageInDB, status_code=status.HTTP_201_CREATED)
def create_page(
    body: CmsPageCreate,
    db: Session = Depends(get_db),
    _admin: User = Depends(require_roles("admin")),
):
    existing = (
        db.query(CmsPage)
        .filter(CmsPage.slug == body.slug, CmsPage.deleted_at.is_(None))
        .first()
    )
    if existing:
        raise ConflictError("A page with this slug already exists")
    page = CmsPage(**body.model_dump())
    db.add(page)
    db.commit()
    db.refresh(page)
    return page


@router.get("/{page_id}", response_model=CmsPageInDB)
def get_page_admin(
    page_id: UUID,
    db: Session = Depends(get_db),
    _admin: User = Depends(require_roles("admin")),
):
    page = (
        db.query(CmsPage)
        .filter(CmsPage.id == page_id, CmsPage.deleted_at.is_(None))
        .first()
    )
    if not page:
        raise NotFoundError("Page not found")
    return page


@router.put("/{page_id}", response_model=CmsPageInDB)
def update_page(
    page_id: UUID,
    body: CmsPageUpdate,
    db: Session = Depends(get_db),
    _admin: User = Depends(require_roles("admin")),
):
    page = (
        db.query(CmsPage)
        .filter(CmsPage.id == page_id, CmsPage.deleted_at.is_(None))
        .first()
    )
    if not page:
        raise NotFoundError("Page not found")
    data = body.model_dump(exclude_unset=True)
    if "slug" in data and data["slug"] != page.slug:
        clash = (
            db.query(CmsPage)
            .filter(
                CmsPage.slug == data["slug"],
                CmsPage.deleted_at.is_(None),
                CmsPage.id != page.id,
            )
            .first()
        )
        if clash:
            raise ConflictError("A page with this slug already exists")
    for key, value in data.items():
        setattr(page, key, value)
    db.commit()
    db.refresh(page)
    return page


@router.delete("/{page_id}", response_model=CmsPageInDB)
def delete_page(
    page_id: UUID,
    db: Session = Depends(get_db),
    _admin: User = Depends(require_roles("admin")),
):
    from datetime import datetime, timezone

    page = (
        db.query(CmsPage)
        .filter(CmsPage.id == page_id, CmsPage.deleted_at.is_(None))
        .first()
    )
    if not page:
        raise NotFoundError("Page not found")
    page.deleted_at = datetime.now(timezone.utc)
    db.commit()
    db.refresh(page)
    return page


public_router = APIRouter()


@public_router.get("/{slug}", response_model=CmsPageInDB)
def get_published_page(slug: str, db: Session = Depends(get_db)):
    page = (
        db.query(CmsPage)
        .filter(
            CmsPage.slug == slug,
            CmsPage.published.is_(True),
            CmsPage.deleted_at.is_(None),
        )
        .first()
    )
    if not page:
        raise NotFoundError("Page not found")
    return page

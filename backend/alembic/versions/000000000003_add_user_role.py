"""Add role column to users

Revision ID: 000000000003
Revises: 000000000002
Create Date: 2026-07-29 15:40:00.000000

"""
from alembic import op
import sqlalchemy as sa

revision = "000000000003"
down_revision = "000000000002"
branch_labels = None
depends_on = None


def upgrade():
    op.add_column(
        "users",
        sa.Column(
            "role",
            sa.String(),
            nullable=False,
            server_default="customer",
        ),
    )


def downgrade():
    op.drop_column("users", "role")

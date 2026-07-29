from pydantic_settings import BaseSettings
from pydantic import PostgresDsn
from typing import List
import json

class Settings(BaseSettings):
    # App
    PROJECT_NAME: str = "Property AI Studio"
    API_V1_STR: str = "/api/v1"

    # Server
    SERVER_HOST: str = "localhost"
    SERVER_PORT: int = 8000

    # Debug
    DEBUG: bool = False

    # Security
    SECRET_KEY: str
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 8  # 8 days
    REFRESH_TOKEN_EXPIRE_DAYS: int = 30
    ALGORITHM: str = "HS256"

    # Database
    POSTGRES_SERVER: str
    POSTGRES_USER: str
    POSTGRES_PASSWORD: str
    POSTGRES_DB: str

    # AI
    GEMINI_API_KEY: str = ""
    GEMINI_MODEL: str = "gemini-2.0-flash"

    # CORS
    BACKEND_CORS_ORIGINS: List[str] = ["http://localhost:3000"]

    @property
    def database_url(self) -> PostgresDsn:
        return PostgresDsn.build(
            scheme="postgresql",
            username=self.POSTGRES_USER,
            password=self.POSTGRES_PASSWORD,
            host=self.POSTGRES_SERVER,
            path=f"{self.POSTGRES_DB or ''}",
        )

    class Config:
        case_sensitive = True
        env_file = ".env"

settings = Settings()

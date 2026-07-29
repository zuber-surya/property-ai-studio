from typing import Any, Optional


class AppException(Exception):
    """Base application exception with HTTP status and error code."""

    def __init__(
        self,
        detail: str,
        status_code: int = 400,
        code: Optional[str] = None,
        errors: Optional[Any] = None,
    ):
        self.detail = detail
        self.status_code = status_code
        self.code = code or "app_error"
        self.errors = errors
        super().__init__(detail)


class NotFoundError(AppException):
    def __init__(self, detail: str = "Resource not found", code: str = "not_found"):
        super().__init__(detail=detail, status_code=404, code=code)


class UnauthorizedError(AppException):
    def __init__(self, detail: str = "Not authenticated", code: str = "unauthorized"):
        super().__init__(detail=detail, status_code=401, code=code)


class ForbiddenError(AppException):
    def __init__(self, detail: str = "Not enough permissions", code: str = "forbidden"):
        super().__init__(detail=detail, status_code=403, code=code)


class ConflictError(AppException):
    def __init__(self, detail: str = "Conflict", code: str = "conflict"):
        super().__init__(detail=detail, status_code=409, code=code)

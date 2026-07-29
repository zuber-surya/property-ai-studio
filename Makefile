.PHONY: help install dev build up down logs prune rebuild test lint

# Help target
help:
	@echo "Available targets:"
	@echo "  make help     - Show this help message"
	@echo "  make install  - Install dependencies for both frontend and backend"
	@echo "  make dev      - Start development environment"
	@echo "  make build    - Build Docker images"
	@echo "  make up       - Start containers"
	@echo "  make down     - Stop and remove containers"
	@echo "  make logs     - View container logs"
	@echo "  make prune    - Remove containers, networks, and images"
	@echo "  make rebuild  - Rebuild and restart containers"
	@echo "  make test     - Run tests"
	@echo "  make lint     - Run linters"

# Install dependencies
install:
	cd frontend && npm install
	cd backend && pip install -r requirements.txt

# Development server (without Docker)
dev:
	@echo "Starting development servers..."
	@echo "Frontend: http://localhost:3000"
	@echo "Backend: http://localhost:8000"
	@echo "Make sure to set up your .env files first!"
	cd frontend && npm run dev &
	cd backend && uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

# Docker Compose commands
build:
	docker-compose build

up:
	docker-compose up -d

down:
	docker-compose down

logs:
	docker-compose logs -f

prune:
	docker-compose down --rmi all --volumes --remove-orphans

rebuild: down build up

# Testing
test:
	cd backend && pytest

# Linting
lint:
	cd frontend && npm run lint
	cd backend && flake8 .
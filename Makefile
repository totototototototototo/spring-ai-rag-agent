PNPM ?= pnpm
DOCKER_COMPOSE ?= docker compose

.PHONY: install build test dev-backend dev-frontend docker-images up down logs clean

install:
	$(PNPM) install

build:
	$(PNPM) build

test:
	$(PNPM) test

dev-backend:
	cd backend && ./gradlew bootRun

dev-frontend:
	cd frontend && $(PNPM) start

docker-images:
	cd backend && ./gradlew jibDockerBuild
	docker build -f frontend/Dockerfile -t lumera/rag-frontend:latest .

up:
	$(DOCKER_COMPOSE) up -d

down:
	$(DOCKER_COMPOSE) down

logs:
	$(DOCKER_COMPOSE) logs -f

clean:
	$(PNPM) exec turbo clean
	cd backend && ./gradlew clean

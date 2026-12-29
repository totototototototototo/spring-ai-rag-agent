# Lumera RAG

Application full-stack de conversation avec RAG :

- **Backend** : Java 21, Spring Boot 4.2.1, Spring AI 2.1.1 et Gradle
- **Frontend** : Angular 20 et pnpm
- **RAG** : import PDF/TXT/MD, embeddings locaux, recherche vectorielle et outil `search_documents`

## Prérequis

- Java 21
- Node.js 22 et pnpm 10

## Backend

```bash
cd backend
./gradlew test
./gradlew bootRun
```

L’API écoute sur `http://localhost:8080`.

## Frontend

```bash
cd frontend
pnpm install
pnpm start
```

L’interface Angular écoute sur `http://localhost:4200`.

## Docker

```bash
cd backend
./gradlew jibDockerBuild
cd ../frontend
docker build -t lumera/rag-frontend:latest .
cd ..
docker compose up
```

Ouvre [http://localhost:4200](http://localhost:4200). En production, Nginx expose l’API via `/api` et la proxifie vers le backend.

Le workflow GitHub Actions **Docker images** teste les applications, construit les deux images et les fournit dans l’artifact `docker-images`.

## Mode LLM

Par défaut, le chat utilise un mode local extractif sans appel LLM. Pour activer un modèle via Spring AI :

```bash
export AI_ENABLED=true
export OPENAI_API_KEY=<ta-cle>
export AI_MODEL=gpt-4o-mini
```

Pour une API compatible Mistral :

```bash
export AI_ENABLED=true
export MISTRAL_API_KEY=<ta-cle-mistral>
export OPENAI_BASE_URL=https://api.mistral.ai/v1
export AI_MODEL=mistral-large-latest
```

## API

- `POST /api/documents` avec un fichier multipart `file`
- `GET /api/documents`
- `DELETE /api/documents/{id}`
- `POST /api/documents/search` avec `{ "query": "...", "limit": 5 }`
- `POST /api/chat` avec `{ "message": "..." }`

## Tests

```bash
cd backend && ./gradlew test
cd frontend && pnpm exec ng test --watch=false --browsers=ChromeHeadless
```

Les documents et le vector store sont actuellement en mémoire et sont perdus au redémarrage.

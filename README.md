# Lumera RAG

Application full-stack de conversation avec RAG :

- **Monorepo** : pnpm + Turborepo avec cache de build
- **Backend** : Java 21, Spring Boot 4.2.1, Spring AI 2.1.1 et Gradle
- **Frontend** : Angular 20
- **RAG** : import PDF/TXT/MD, embeddings locaux, recherche vectorielle et outil `search_documents`

## Prérequis

- Java 21
- Node.js 22 et pnpm 10

## Installation, build et tests

```bash
pnpm install
pnpm build
pnpm test
```

Turborepo exécute les tâches `build` et `test` des deux packages et met leurs sorties en cache dans `.turbo`.

## Lancer séparément

Backend :

```bash
cd backend
./gradlew bootRun
```

Frontend :

```bash
cd frontend
pnpm start
```

L’interface Angular écoute sur [http://localhost:4200](http://localhost:4200).

## Docker

```bash
cd backend
./gradlew jibDockerBuild
cd ..
docker build -f frontend/Dockerfile -t lumera/rag-frontend:latest .
docker compose up
```

Le backend utilise une image JRE Alpine minimale. Le frontend utilise une image finale Nginx Alpine minimale. En production, Nginx expose l’API via `/api` et la proxifie vers le backend.

## Caches et CI

Le workflow **Docker images** active :

- le cache Turborepo `.turbo`
- le cache de build Gradle
- le cache des couches Jib
- le cache Buildx GitHub Actions pour l’image frontend
- des contrôles de taille maximale pour les images backend et frontend

Les images sont ensuite fournies dans l’artifact `docker-images`.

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

Les documents et le vector store sont actuellement en mémoire et sont perdus au redémarrage.

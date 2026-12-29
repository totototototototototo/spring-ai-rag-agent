# Lumera RAG

Application full-stack de conversation avec RAG :

- **Monorepo** : pnpm + Turborepo avec cache de build
- **Backend** : Java 21, Spring Boot 4.2.1, Spring AI 2.1.1, Gradle et PostgreSQL/pgvector
- **Frontend** : Angular 20, Angular Material, police Inter et design tokens personnalisés
- **RAG** : import PDF/TXT/MD, embeddings stockés dans pgvector, recherche vectorielle et outil `search_documents`

## Commandes rapides

```bash
make install
make build
make test
```

Autres commandes :

```bash
make dev-backend
make dev-frontend
make docker-images
make up
make down
make logs
make clean
```

Turborepo met en cache les tâches `build` et `test`. Le workflow CI active aussi les caches Gradle, Jib et Buildx.

## Base de données

Le RAG utilise PostgreSQL avec l’extension **pgvector**. La connexion locale par défaut est `jdbc:postgresql://localhost:5432/lumera` avec `lumera/lumera`.

Avec Docker :

```bash
make docker-images
make up
```

Le service `postgres` utilise `pgvector/pgvector:0.8.0-pg17` et un volume persistant `pgdata`.

## Lancer séparément

Backend :

```bash
make dev-backend
```

Frontend :

```bash
make dev-frontend
```

L’interface Angular écoute sur [http://localhost:4200](http://localhost:4200).

## Images Docker

```bash
make docker-images
make up
```

Le backend utilise une image JRE Alpine minimale. Le frontend utilise une image finale Nginx Alpine minimale. En production, Nginx expose l’API via `/api` et la proxifie vers le backend.

La CI vérifie aussi des budgets de taille pour les deux images et les publie dans l’artifact `docker-images`.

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

## Captures

Les captures avant/après du frontend sont disponibles dans `docs/screenshots`.

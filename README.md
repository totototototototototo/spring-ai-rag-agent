# Lumera RAG

Application full-stack de conversation avec RAG :

- **Monorepo** : pnpm + Turborepo avec cache de build
- **Backend** : Java 21, Spring Boot 4.2.1, Spring AI 2.1.1, Gradle, PostgreSQL/pgvector
  - Architecture **modular monolith DDD** : bounded contexts `documents`, `chat`,
    `administration`, `identity` (préfigurateur) et `shared` (kernel transverse).
    Frontières prêtes pour une future extraction en microservices.
- **Frontend** : Angular 20, design system interne `@lumera/design-system`
  (composants `ls-*`, tokens **dark/light**), police Inter
- **Design System** : lib `design-system/` avec **Storybook** (thèmes light/dark)
- **RAG** : import PDF/TXT/MD, embeddings stockés dans pgvector, recherche vectorielle
- **Streaming** : réponses en **SSE** (`POST /api/chat/stream`)
- **SSO** : **Keycloak** (OAuth2/OIDC) avec realm importé au boot

## Design System & Storybook

La lib `@lumera/design-system` fournit les tokens de thème (clair/sombre) et les
composants Angular standalone (`ls-button`, `ls-card`, `ls-badge`, `ls-avatar`,
`ls-input`).

```bash
cd design-system
pnpm install
pnpm storybook          # http://localhost:6006
```

Le sélecteur de thème de Storybook permet de basculer entre `light` et `dark`.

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

## Base de données

Le RAG utilise PostgreSQL avec l’extension **pgvector**. Connexion locale par
défaut : `jdbc:postgresql://localhost:5432/lumera` avec `lumera/lumera`.

## SSO Keycloak

Le `docker-compose.yml` inclut un service **Keycloak** (`start-dev --import-realm`)
qui importe automatiquement le realm `keycloak/lumera-realm.json` au premier boot.

- URL Keycloak : http://localhost:8081
- Admin Keycloak : `admin` / `admin`
- Realm : `lumera`
- Clients : `lumera-frontend`, `lumera-backend`, `lumera-admin`
- Utilisateurs importés : `admin`/`admin` (rôle `admin`), `user`/`user` (rôle `user`)

Pour activer la validation JWT côté backend :

```bash
export SECURITY_ENABLED=true
make up
```

Côté frontend, le SSO est configuré dans `environment*.ts` (`keycloak.issuer`,
`keycloak.clientId`). Si Keycloak est injoignable, l’app bascule en mode dev.

## Streaming (SSE)

- `POST /api/chat/stream` renvoie un flux `text/event-stream` avec les événements
  `sources`, `delta`, `done`, `error` (DTO `ChatStreamEvent`).
- Le frontend consomme ce flux via `fetch` + `ReadableStream` (`streamChat`).

## API

- `POST /api/documents` avec un fichier multipart `file`
- `GET /api/documents`
- `DELETE /api/documents/{id}`
- `POST /api/documents/search` avec `{ "query": "...", "limit": 5 }`
- `POST /api/chat` avec `{ "message": "..." }` (synchrone)
- `POST /api/chat/stream` (SSE streaming)
- `GET /api/admin/me`, `GET /api/admin/stats` (rôle `ADMIN` requis si SSO activé)

## Mode LLM

Par défaut, le chat utilise un mode local extractif sans appel LLM. Le provider
par défaut est **Mistral** (via l'API compatible OpenAI de Mistral,
`https://api.mistral.ai/v1`, modèle `mistral-large-latest`).

Pour activer Mistral :

```bash
export AI_ENABLED=true
export MISTRAL_API_KEY=<ta-cle-mistral>
```

Pour utiliser OpenAI à la place :

```bash
export AI_ENABLED=true
export OPENAI_API_KEY=<ta-cle>
export OPENAI_BASE_URL=https://api.openai.com/v1
export AI_MODEL=gpt-4o-mini
```

## Captures

Les captures avant/après du frontend sont disponibles dans `docs/screenshots`.

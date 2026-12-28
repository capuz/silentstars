---
repo: "VipinKankal/HMS-SaaS"
name: "HMS-SaaS"
description: "Hospital Management System SaaS — backend, database, API specifications, and project documentation."
readmeQualityOk: true
url: "https://github.com/VipinKankal/HMS-SaaS"
language: "Java"
languages: ["Java", "JavaScript"]
languagePcts: [61, 33]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 5
contributors: 1
recentReleases: 0
createdAt: "2026-10-10T09:18:32Z"
lastCommitAt: "2026-12-28T14:28:41Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 40
maintainers: ["VipinKankal"]
openGraphImageUrl: "https://opengraph.githubassets.com/7ddda1434d8f3869223ee5b5b908fa600abc59e54c5ddbd6d275ae8ffcebd259/VipinKankal/HMS-SaaS"
---

HMS SaaS

HMS SaaS is a multi-tenant hospital-management platform with a Spring Boot backend, a React frontend, PostgreSQL persistence, and Flyway-managed database migrations.

## Repository layout

- `backend/` — Spring Boot API, security, tenant isolation, tests, and Flyway migrations.
- `frontend/` — React/Vite application with role-based workflows and frontend tests.
- `docs/` — Architecture, audit, workflow, and implementation documentation.
- `compose.dev.yml` — Local PostgreSQL development service.
- `docker-compose.yml` — Local PostgreSQL service for the current development configuration.

## Prerequisites

- Java 25 (LTS)
- Maven 3.9+
- Node.js 20.19+ and npm 10+
- Docker Desktop or another Docker Compose implementation

## Local development

1. Copy the appropriate example environment file and fill in local-only values. Never commit `.env` files or credentials.
2. Start PostgreSQL:

   ```powershell
   docker compose -f compose.dev.yml up -d
   ```

3. Start the backend:

   ```powershell
   cd backend
   mvn spring-boot:run
   ```

4. Start the frontend in another terminal:

   ```powershell
   cd frontend
   npm ci
   npm run dev
   ```

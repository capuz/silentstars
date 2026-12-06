---
repo: "cthit/Gamma"
name: "Gamma"
description: "OAuth2 SSO for the IT-division"
readmeQualityOk: true
url: "https://github.com/cthit/Gamma"
homepage: "https://auth.chalmers.it"
language: "Java"
languages: ["Java", "TypeScript"]
languagePcts: [59, 26]
topics: ["oauth2", "java", "spring-boot", "postgresql"]
stars: 13
forks: 9
openIssues: 13
closedIssues: 560
watchers: 15
contributors: 9
recentReleases: 0
createdAt: "2018-03-28T18:08:43Z"
lastCommitAt: "2026-12-06T12:27:40Z"
lastReleaseAt: "2025-10-22T06:08:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "community_watch", "fork_magnet"]
healthScore: 92
undervaluedScore: 68
maintainers: ["Portals", "Goosetaf"]
openGraphImageUrl: "https://opengraph.githubassets.com/35520248fb6ba6d289bd93a9a7eddce0ee412acf8d728d05a0a9bd422aee814b/cthit/Gamma"
---

# Gamma

Gamma is a **membership and identity management system** built for [Chalmers IT student division](https://chalmers.it). It serves as the central directory for members, groups, OAuth2 clients, and API keys.

- **Language:** Java 25
- **Framework:** Spring Boot 4.2.0
- **Build:** Gradle 9.9.3 (wrapper)
- **Database:** PostgreSQL 16+ with Flyway migrations
- **Cache/Sessions:** Redis 7+
- **UI:** Thymeleaf + HTMX, styled by a single hand-written stylesheet (`app/src/main/resources/static/css/main.css`, BEM naming)
- **Auth:** Spring Security, OAuth2 Authorization Server, API keys

## Quick Start

### Prerequisites

- JDK 25 (Temurin recommended)
- Docker (for Testcontainers dev services and E2E tests)
- Node.js 22.22+ and pnpm (for E2E tests)

### Run locally

In bash:

```bash
# Starts Spring Boot with auto-started PostgreSQL and Redis via Testcontainers
DEV_SERVICES_ENABLED=true PRODUCTION=false ./gradlew bootRun
```

In PowerShell:

```powershell
$env:DEV_SERVICES_ENABLED="true"; $env:PRODUCTION="false"; ./gradlew bootRun
```

The app starts on `http://localhost:8081`. On first run, an admin user is auto-created (credentials logged to stdout).

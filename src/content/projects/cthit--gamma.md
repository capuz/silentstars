---
repo: "cthit/Gamma"
name: "Gamma"
description: "OAuth2 SSO for the IT-division"
readmeQualityOk: true
url: "https://github.com/cthit/Gamma"
homepage: "https://auth.chalmers.it"
language: "Java"
languages: ["Java", "TypeScript"]
languagePcts: [58, 23]
topics: ["oauth2", "java", "spring-boot", "postgresql"]
stars: 13
forks: 9
openIssues: 13
closedIssues: 562
watchers: 15
contributors: 9
recentReleases: 0
createdAt: "2018-03-28T18:08:43Z"
lastCommitAt: "2026-12-11T19:55:40Z"
lastReleaseAt: "2025-10-22T06:08:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "community_watch", "fork_magnet"]
healthScore: 93
undervaluedScore: 70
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
- **UI:** React 19 with the React Compiler, TanStack Router and Query, shadcn/Radix and Tailwind CSS in [`web/`](https://github.com/cthit/Gamma/blob/HEAD/web/README.md), talking to Gamma over protobuf ([Connect](https://connectrpc.com)) with messages and services from [`proto/`](https://github.com/cthit/Gamma/blob/HEAD/proto/)
- **Auth:** Spring Security, OAuth2 Authorization Server, API keys

## Quick Start

### Prerequisites

- JDK 25 (Temurin recommended)
- Docker (for Testcontainers dev services and E2E tests)
- Node.js 22.22+ and pnpm (for the web interface and the E2E tests)

### Run locally

In bash:

```bash
# Starts Spring Boot with auto-started PostgreSQL and Redis via Testcontainers
DEV_SERVICES_ENABLED=true PRODUCTION=false ./gradlew bootRun
```

In PowerShell:

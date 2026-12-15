---
repo: "proxy-smart/proxy-smart"
name: "proxy-smart"
description: "Healthcare Identity Management and Access Administration on Keycloak"
readmeQualityOk: true
url: "https://github.com/proxy-smart/proxy-smart"
homepage: "https://proxy-smart.github.io/proxy-smart/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["healthcare"]
stars: 13
forks: 4
openIssues: 8
closedIssues: 58
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2025-06-28T22:04:55Z"
lastCommitAt: "2026-12-15T17:02:02Z"
lastReleaseAt: "2026-05-22T16:03:54Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 97
undervaluedScore: 76
maintainers: ["github-actions[bot]", "quotentiroler", "proxy-smart-releaser[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0757cd7ac75d4315b78375661d33d8683819def80870bfd8de64442c8907601b/proxy-smart/proxy-smart"
---

# Proxy Smart

---

## What is Proxy Smart?

Proxy Smart sits between your SMART apps and FHIR servers, handling authentication and authorization. It doesn't store any clinical data -- requests pass through to your existing FHIR servers, and the proxy manages OAuth flows and access control.

| You provide | Proxy Smart handles |
|---|---|
| A FHIR server (HAPI FHIR, Microsoft FHIR Server, AWS HealthLake, etc.) | SMART App Launch 2.2.0 flows |
| Keycloak (included in Docker setup) | OAuth 2.0 authorization & token management |
| Your SMART apps | Scope-based access control & FHIR proxying |

## Quick Start

**Requirements:** Node.js ≥18, Bun ≥1.0, Docker

```bash
# Clone the repository
git clone https://github.com/proxy-smart/proxy-smart.git
cd proxy-smart

# Install workspace dependencies
bun install

# Start the dev stack (Keycloak, PostgreSQL, Orthanc, backend container)
bun run docker:dev

# Or run the backend locally against that stack
bun run dev
```

Then open:

| Service | URL |
|---|---|
| Backend API | http://localhost:8445 |
| Admin UI | http://localhost:8445/webapp/ |
| Keycloak | http://localhost:8080 |
| Orthanc (DICOMweb) | http://localhost:8042 |

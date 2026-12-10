---
repo: "Smejia11/QueueApi"
name: "QueueApi"
description: "A lightweight Node.js/Express API demonstrating background job processing with BullMQ and Redis. Ideal for tasks such as email notifications, image processing, or any workload you don’t want to block HTTP requests."
readmeQualityOk: true
url: "https://github.com/Smejia11/QueueApi"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2024-08-26T16:45:09Z"
lastCommitAt: "2026-12-10T18:48:23Z"
lastReleaseAt: "2025-09-19T19:57:45Z"
status: "thriving"
tags: []
healthScore: 82
undervaluedScore: 52
maintainers: ["Smejia11", "claude", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/bed81f16df5e3c5697ee9ae0b5cf46020d91981dea04bef275c87f7faf6ee6ae/Smejia11/QueueApi"
---

# Queue API

API en **Express + TypeScript** para mover trabajo lento fuera de la petición HTTP. El cliente encola una tarea y recibe un id de inmediato. Un worker de **BullMQ** la procesa en segundo plano, con reintentos y backoff exponencial. El cliente consulta su estado o descarga el resultado en Excel.

```
POST /api/v1/bgtask ──► Redis (BullMQ) ──► worker ──► resultado
        ▲                                                  │
        └──── GET /api/v1/bgtask/:id/:queue/:taskName ◄────┘
```

---
repo: "zkorum/agora"
name: "agora"
description: "Monorepo for Agora Citizen Network"
readmeQualityOk: true
url: "https://github.com/zkorum/agora"
homepage: "https://www.agoracitizen.network"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [78]
stars: 45
forks: 17
openIssues: 60
closedIssues: 115
watchers: 5
contributors: 11
recentReleases: 0
createdAt: "2023-06-06T05:31:45Z"
lastCommitAt: "2026-12-22T20:21:53Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 89
undervaluedScore: 57
maintainers: ["nicobao", "yuting-jn", "bruchansky"]
openGraphImageUrl: "https://opengraph.githubassets.com/1893c70d1aa67675fdaea17842161a46fe8651e7718a217362f32139991a4989/zkorum/agora"
discussionCount: 1
---

# Agora Citizen Network

[Agora Citizen Network](https://agoracitizen.network) is an open-source platform
for collective deliberation and decision-making.

Start in **[services/app](https://github.com/zkorum/agora/blob/HEAD/services/app/README.md)** for frontend development.
The SvelteKit application includes the public website. The older
[Vue/Quasar client](https://github.com/zkorum/agora/blob/HEAD/services/agora/README.md) is maintained for legacy deployments.

## Architecture

Both frontends call the [Fastify API](https://github.com/zkorum/agora/blob/HEAD/services/api/README.md). PostgreSQL stores
application data and durable work records. Workers handle analysis, rankings,
translation, imports, exports, email and cleanup. Valkey carries import jobs
and signals when analysis or scoring work is ready.

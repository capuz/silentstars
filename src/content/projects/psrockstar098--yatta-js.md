---
repo: "psrockstar098/yatta.js"
name: "yatta.js"
description: "Backend-as-a-server for Bun. Database, auth, mail, storage, realtime, jobs and observability in one runtime. No build step. MIT licensed."
readmeQualityOk: true
url: "https://github.com/psrockstar098/yatta.js"
homepage: "https://yatta.js.org/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
topics: ["api", "auth", "backend", "bun", "framework", "job-queue", "orm", "realtime", "self-hosted", "sqlite"]
stars: 7
forks: 0
openIssues: 9
closedIssues: 6
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-17T04:46:45Z"
lastCommitAt: "2026-12-28T13:32:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 78
undervaluedScore: 47
maintainers: ["psrockstar098"]
openGraphImageUrl: "https://opengraph.githubassets.com/eaf75176e916072d61553d63f2b017259353c707e02b3d1b54e651fff37652a3/psrockstar098/yatta.js"
fundingLinks: ["KO_FI:https://ko-fi.com/yattajs"]
---

# Yatta — the backend framework for Bun

Yatta is a batteries-included backend framework for [Bun](https://bun.com):
routing, a type-safe ORM over five embedded databases, auth, jobs, cache,
storage, mail, realtime, and observability in one package. No build step,
no database server, no account — TypeScript runs directly on Bun's native
primitives (`Bun.serve`, `bun:sqlite`, WebSockets, `Bun.password`).

**Batteries-included backend for Bun · MIT**
Docs: [yatta.js.org](https://yatta.js.org)

## Quickstart

```bash
bunx yatta.js new my-app
cd my-app && bun install && bun run dev
```

```ts
import { createAPI, API } from "yatta.js/api";
const api = createAPI("/api");
api.get("/hello", () => API.json({ hello: "world" }));
Bun.serve({ port: 4000, fetch: (req) => api.handle(req, {}) });
```

Auth, database, jobs, cache, storage, mail, realtime, observability —
built in, no extra services to run.

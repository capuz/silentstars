---
repo: "ashita-ai/tessera"
name: "tessera"
description: "Service contract coordination for APIs, services, and data models. Producers publish schemas, consumers register dependencies, breaking changes require acknowledgment."
readmeQualityOk: true
url: "https://github.com/ashita-ai/tessera"
homepage: "https://ashita-ai.github.io/tessera/"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [71, 23]
topics: ["database", "distributed-systems", "ai", "metadata"]
stars: 16
forks: 8
openIssues: 11
closedIssues: 229
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2025-12-20T06:23:10Z"
lastCommitAt: "2026-12-15T15:08:24Z"
lastReleaseAt: "2026-01-01T03:57:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 53
maintainers: ["evanvolgas"]
openGraphImageUrl: "https://opengraph.githubassets.com/2070ce0c93afceedb63baa5b8ea1aa246a4caa697bfe17410be35cc4e021e872/ashita-ai/tessera"
---

**Tessera gives coding agents architectural context for the line they’re editing.** Give it a checkout to find callers, handlers and contracts. Give it a diff to see what changed and how to test it. Connect live traffic and teams to coordinate a rollout.

Suppose Orders drops `currency` from `GET /orders/{id}`. Two services call it. Checkout declares that it reads other fields. Billing reads `currency`. Tessera gives Payments a specific question and a test to run before approving.

## 60-Second Quickstart

[Install Tessera](https://github.com/ashita-ai/tessera/blob/HEAD/docs/getting-started/installation.md) or run `make install` from this checkout with Go and Make. The CLI, agent server and browser UI ship together.

```sh
# From the Tessera source directory on macOS or Linux
make install
export PATH="$HOME/.local/bin:$PATH"

# From the project you want to understand
cd /path/to/project
tessera explore .
```

Open the URL printed in that terminal. Use **API map → Trace code** to follow a call from a file and line, or **Recent changes** to investigate a clean Git checkout. Stop the temporary server with Ctrl+C. No live traffic, database setup or running application is required.

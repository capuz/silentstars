---
repo: "claix-dev/claix-core"
name: "claix-core"
description: "Deterministic SQL firewall with rollback and scoped database access layer for AI agents."
readmeQualityOk: true
url: "https://github.com/claix-dev/claix-core"
homepage: "https://www.claix.dev/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["agents", "agents-llm", "agents-skills", "ai", "database", "firewall", "firewall-rules", "guard", "guardrails", "mysql"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 7
createdAt: "2026-12-03T16:42:46Z"
lastCommitAt: "2026-12-28T12:12:15Z"
lastReleaseAt: "2026-12-28T12:18:07Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 74
undervaluedScore: 49
maintainers: ["Gaelproodoos"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1482413976/dd1fd0ee-7f15-4e82-aed8-b66ab34173bf"
discussionCount: 6
---

# Claix Core

> Self-hosted SQL firewall for AI agents. **Retrieve** scoped reads, **Guard** every write, **Rollback** the writes you allow. 0.4.2 adds human-to-agent identity, PostgreSQL / Supabase RLS, zero-config audit, and optional OTLP traces.

```sh
npx @claix-dev/core demo
```

Node 22.13+. No Docker and no model key. The sandbox runs Retrieve, Guard, `execute_on_allow` and Rollback on SQLite.

## Architecture in 15 seconds

The agent talks to Claix. Claix talks to your database.

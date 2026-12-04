---
repo: "postgres-ai/postgresai"
name: "postgresai"
description: "postgresai – Postgres observability built for humans and AI agents"
readmeQualityOk: true
url: "https://github.com/postgres-ai/postgresai"
homepage: "https://postgres.ai/products/monitoring"
language: "TypeScript"
languages: ["TypeScript", "Python"]
languagePcts: [42, 28]
topics: ["ai-agents", "claude-code", "cli", "grafana", "health-check", "mcp", "mcp-server", "monitoring", "observability", "postgres"]
stars: 143
forks: 10
openIssues: 4
closedIssues: 1
watchers: 1
contributors: 9
recentReleases: 0
createdAt: "2025-08-29T23:45:18Z"
lastCommitAt: "2026-12-04T04:36:25Z"
lastReleaseAt: "2026-06-02T21:41:48Z"
status: "thriving"
tags: []
healthScore: 64
undervaluedScore: 39
maintainers: ["Sarumyan", "NikolayS", "samo-agent"]
openGraphImageUrl: "https://opengraph.githubassets.com/9c5a8fc962f596ed2227e3c6dcc9ab5c93a341faa54f1733e4af69f97ee86ad1/postgres-ai/postgresai"
---

# PostgresAI

### Open-source PostgreSQL Monitoring v4 — built for humans and AI agents

**One Rust binary (`pgai-mon`). Parquet on disk or S3. Plain SQL queries via DuckDB. Active Session History (ASH) and continuous Database Health.**

Works with **Supabase** · **AWS RDS (incl. PrivateLink) / Aurora (direct)** · **ClickHouse Managed Postgres** · **Self-hosted PostgreSQL**

[PostgresAI Console](https://console.postgres.ai/addorg) ·
[Docs](https://postgres.ai/docs) ·
[Quick start](#quick-start) ·
[Query in SQL](#query-monitoring-in-plain-sql) ·
[Pricing](https://postgres.ai/pricing)

---

The commands below target Monitoring v4; see [installation versions](#installation-versions) for release-channel requirements.

Give your AI coding agent (Claude Code, Codex, Cursor) one command and let it connect, monitor, and diagnose your Postgres:

```bash
npx skills add postgres-ai/postgresai --skill postgresai
```

Or start a local demo with sample Postgres traffic (requires Docker):

```bash
npx pgai mon local-install --demo
```

Battle-tested in the PostgresAI team's work with companies including [GitLab, Miro, Chewy, Suno, Supabase, Gadget, and more](https://postgres.ai).

---

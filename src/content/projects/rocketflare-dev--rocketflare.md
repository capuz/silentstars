---
repo: "rocketflare-dev/rocketflare"
name: "rocketflare"
description: "Rocketflare — multi-tenant SaaS starter: Hono API + React UI on Cloudflare Workers, CLI, shared zod contracts"
readmeQualityOk: true
url: "https://github.com/rocketflare-dev/rocketflare"
homepage: "https://rocketflare.dev"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [79, 20]
topics: ["ai-agents", "b2b-saas", "boilerplate", "cloudflare", "cloudflare-workers", "drizzle-orm", "hono", "internal-tools", "multi-tenancy", "multi-tenant"]
stars: 18
forks: 3
openIssues: 75
closedIssues: 68
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-09-01T14:00:26Z"
lastCommitAt: "2026-12-08T13:36:22Z"
lastReleaseAt: "2026-09-18T19:14:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 50
maintainers: ["cliftonc", "robinbowes"]
openGraphImageUrl: "https://opengraph.githubassets.com/39cde7cba64ed2ea429a51e3f33590304017da3956cbf6238041784e283159f8/rocketflare-dev/rocketflare"
discussionCount: 1
---

It runs on Cloudflare Workers. Copy it, rename it and ship an internal tool or a B2B product; each
new process then goes into the same app as another domain. It works alongside the agent platforms
rather than replacing them, as the governed tool server they reach over MCP.

Rocketflare is one repository that already solves the platform work every internal or B2B product
needs before its first real feature: tenancy, sign-in, roles and permissions, background jobs,
realtime, file storage, opt-in analytics dashboards, an AI layer (chat, agents, retrieval) and a CLI —
running as a single Cloudflare Worker over Postgres, with a React UI and a shared contract package
that keeps the API, the UI and the CLI in agreement. The first local run needs **zero external
credentials**, and the codebase is written to be driven by a coding agent: `CLAUDE.md`,
`.claude/rules/`, per-directory guides and a "how it works" reference mean the next feature is a
contract → schema → route → page (→ command) loop, not a platform project.

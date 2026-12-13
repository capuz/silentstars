---
repo: "gitayg/appCrane"
name: "appCrane"
description: "Self-hosted PaaS with an MCP control plane: your AI agent deploys, inspects and rolls back. SSO and audit included."
readmeQualityOk: true
url: "https://github.com/gitayg/appCrane"
homepage: "https://appcrane.dev"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [86]
topics: ["agent-native", "ai-agents", "claude", "deployment", "devops", "docker", "heroku-alternative", "mcp", "model-context-protocol", "paas"]
stars: 8
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-04-07T03:36:49Z"
lastCommitAt: "2026-12-13T19:20:54Z"
lastReleaseAt: "2026-08-01T01:51:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 60
maintainers: ["gitayg", "claude", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f4d87bf7ec7431fc4f7ce73b1282a934701c4db6aa221fa5b1459b7a270141ab/gitayg/appCrane"
---

# AppCrane

**Self-hosted PaaS where the agent is the operator and the platform keeps the receipts.**

**[appcrane.dev](https://appcrane.dev)** · [How it compares](https://appcrane.dev/comparison.html) · [Deploy from Claude](https://appcrane.dev/deploy-from-claude.html) · [MCP connector](https://github.com/gitayg/appcrane-mcp) · [Changelog](https://appcrane.dev/changelog.html)

AppCrane runs the internal apps your team builds with Claude Code or Cursor, on a server you own. An agent creates the app, deploys it, reads the logs and rolls it back through 77 MCP tools — no browser, no curl — while the platform enforces SSO and per-app roles, records every action against the actor that took it (tagged **agent** or **human**), and keeps app secrets out of reach of the person administering the box.

It is for teams that have to self-host — data residency, a customer contract, an internal-only network — and still have to answer *who deployed this, what was in it, and can we undo it?*

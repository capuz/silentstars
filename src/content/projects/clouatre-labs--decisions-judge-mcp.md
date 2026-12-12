---
repo: "clouatre-labs/decisions-judge-mcp"
name: "decisions-judge-mcp"
description: "Typed decisions for AI agents as an MCP tool: yes/no probability (noul), choice, and score in one fast request. Backed by the TypeSafe System One model."
readmeQualityOk: true
url: "https://github.com/clouatre-labs/decisions-judge-mcp"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [98]
topics: ["ai", "cli", "decisions", "judge", "llm", "mcp", "mcp-server", "model-context-protocol", "agent", "decision-making"]
stars: 5
forks: 1
openIssues: 1
closedIssues: 57
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-09-20T22:01:23Z"
lastCommitAt: "2026-12-12T18:43:52Z"
lastReleaseAt: "2026-11-24T01:25:08Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 67
maintainers: ["clouatre", "renovate[bot]", "clouatre-labs-org-admin[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/7cfb2d64cae04ba65e168a0c5287a8a03809183a2c2ec716c1d9135b64540a32/clouatre-labs/decisions-judge-mcp"
---

**Typed decisions for AI agents, as an MCP tool.** Ask yes/no probability (`noul`), choice among options, or score on ordered levels about any JSON application state — all questions answered in one fast request. [OpenSSF Best Practices silver certified](https://www.bestpractices.dev/projects/17101).

Powered by [Cloudflare's Clef decision model](https://developers.cloudflare.com/workers-ai/models/clef/) via Workers AI, with a fallback envelope that never blocks. Further reading on decision-model patterns, from the author's [blog](https://clouatre.ca/blog/).

> **Breaking change:** the server is clef-only: the `JUDGE_PROVIDER` variable is no longer read (any value, including `typesafe-api` or `cloudflare-workers-ai`, is ignored), and the `TYPESAFE_API_KEY`, `TYPESAFE_DEFAULT_MODEL`, and `TYPESAFE_LONG_CONTEXT` variables are removed. Configure the two Cloudflare variables below instead.

## Get started

Add to `claude_desktop_config.json` (`~/Library/Application Support/Claude/`) — the same JSON shape works for codex, goose, and pi:

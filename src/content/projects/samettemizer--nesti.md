---
repo: "samettemizer/nesti"
name: "nesti"
description: "Nesti runs as an advisor through mcp tools or as an autonomous orchestrator for issues. It grounds its work in a hierarchical rag built on vector databases."
readmeQualityOk: true
url: "https://github.com/samettemizer/nesti"
language: "Python"
languages: ["Python"]
languagePcts: [88]
topics: ["ai-orchestrator", "conversation-history", "langgraph", "llm-agents", "python-app", "laravel-framework", "phpunit", "playwright", "primevue", "vitest"]
stars: 5
forks: 1
openIssues: 12
closedIssues: 9
watchers: 0
contributors: 3
recentReleases: 6
createdAt: "2026-07-01T15:08:06Z"
lastCommitAt: "2026-12-19T16:45:09Z"
lastReleaseAt: "2026-12-13T14:31:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 88
undervaluedScore: 57
maintainers: ["samettemizer", "twobitworks"]
openGraphImageUrl: "https://opengraph.githubassets.com/e8abb62bbeb8dd54fd0c8c7c6d8cdda06290ffe746c641f8c7559a9806d48a93/samettemizer/nesti"
fundingLinks: ["PATREON:https://patreon.com/stemizer", "BUY_ME_A_COFFEE:https://buymeacoffee.com/stemizer"]
discussionCount: 0
---

---

Nesti turns opted-in GitLab or GitHub issues into Laravel 13 + PrimeVue 5 (or React + Mantine 9)
Merge Requests or Pull Requests.
It plans and generates code through an LLM cascade, then runs the applicable
PHPUnit, OpenAPI, Vitest and Playwright gates in ephemeral Docker sandboxes.

## How it works

```mermaid
flowchart LR
    A[Claim issue] --> B[Bootstrap, skills and plan]
    B --> C[Generate code]
    C --> D[Test gates]
    D -->|Pass| E[Commit, push and open MR/PR]
    D -->|Retry| C
```

- Providers: subscriptions and paid APIs in your own order
  (`nesti /provider priority`). Paid APIs need
  [configuration](#configuration); local LLM tiers are off by default (they
  need strong GPU hardware).
- Gates run **PHPUnit → OpenAPI → Vitest → Playwright**, chosen by the changed
  files: backend → PHPUnit (+ OpenAPI on API changes), SPA → Vitest +
  Playwright, both → backend and SPA gates, neither → PHPUnit.
- A failed gate escalates the coder for up to `MAX_CODE_RETRIES` extra attempts.
- `README.md`, `CHANGELOG.md` and `docs/` change only when the issue names them.

---

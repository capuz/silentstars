---
repo: "Unknown-333/Lightpath"
name: "Lightpath"
description: "MCP server: your coding agent clicks a button and sees which browser and Node lines ran."
readmeQualityOk: true
url: "https://github.com/Unknown-333/Lightpath"
homepage: "https://unknown-333.github.io/Lightpath/"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [52, 44]
topics: ["code-coverage", "debugging", "developer-tools", "devtools", "fullstack", "mcp", "model-context-protocol", "nodejs", "react", "tracing"]
stars: 9
forks: 0
openIssues: 9
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 9
createdAt: "2026-10-28T18:32:08Z"
lastCommitAt: "2026-12-25T03:16:10Z"
lastReleaseAt: "2026-12-24T15:08:28Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 75
undervaluedScore: 47
maintainers: ["Unknown-333"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1437482166/78140602-3cc0-4563-8825-58ba27373bf2"
discussionCount: 0
---

---

**Playwright shows your agent the page. Lightpath shows it the code that ran.**

**Your coding agent reads your code, but it doesn't see which lines a click actually ran.**

Lightpath is an MCP server for React + Node apps. Your agent clicks a button in your running app and gets back the lines that click ran, in the browser and on the server, from V8's own coverage.

```sh
npx @lightpath-dev/cli init --agent claude-code   # or: cursor, vscode, kiro, other
npx @lightpath-dev/cli doctor
```

Restart your agent and tell it the bug: "I click Mark as paid and Outstanding doesn't drop." It calls `run_action` and gets:

```
POST /api/invoices/INV-2041/pay → 200 [node, 8 ms]
  …
  server/services/ledger.ts
    getSummary 14-28 ×1 not run: 16-27
    markPaid 38-46 ×1
```

`getSummary` ran but skipped lines 16-27, where the totals are summed: it returned a stale cache. That is part of a real answer from a [one-run case study](https://github.com/Unknown-333/Lightpath/blob/HEAD/docs/LAUNCH_CASE_STUDY.md) on a planted bug, where the agent without Lightpath fixed it too.

## Quick start

In your app's folder (React in the browser, a Node server, a `dev` script in `package.json`):

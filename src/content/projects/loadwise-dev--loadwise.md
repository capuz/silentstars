---
repo: "loadwise-dev/loadwise"
name: "loadwise"
description: "Local static analyzer for TypeScript & JavaScript: finds N+1 queries, DB pool leaks, unsafe migrations, unhandled async errors, taint-tracked security bugs (SQLi, SSRF, XSS, weak crypto) and unsafe `any`, with previewable autofixes. Runs as a CLI, editor language server, MCP server and GitHub Action."
readmeQualityOk: true
url: "https://github.com/loadwise-dev/loadwise"
homepage: "https://loadwise.mintlify.app/"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [76, 22]
topics: ["accessibility", "cli", "code-quality", "database", "github-action", "javascript", "linter", "n-plus-one", "nodejs", "performance"]
stars: 7
forks: 1
openIssues: 1
closedIssues: 508
watchers: 0
contributors: 6
recentReleases: 10
createdAt: "2026-11-20T22:39:19Z"
lastCommitAt: "2026-12-29T15:47:02Z"
lastReleaseAt: "2026-12-06T11:44:28Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 99
undervaluedScore: 67
maintainers: ["IbrahimHafez1", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1465968740/4d9185f4-3265-4375-afb5-fa5cc5d8a0e1"
fundingLinks: ["GITHUB:https://github.com/IbrahimHafez1"]
discussionCount: 5
---

**[npm package](https://www.npmjs.com/package/loadwise)** · **[Documentation](https://loadwise.mintlify.app/)** · **[Accuracy](https://github.com/loadwise-dev/loadwise/blob/main/bench/corpus/reviews/0.13-candidate.md)** · **[Sponsor](https://github.com/sponsors/IbrahimHafez1)**

Loadwise checks TypeScript and JavaScript projects for performance, reliability, maintainability, security and accessibility problems. It runs locally without a config file or an API key. Source scans keep your code on your machine by default.

If `report.ts` loops over orders and calls `loadOrder()`, each call might run a database query in `orders.ts`. Loadwise follows the import and points to both locations. This rule is [hidden by default](https://loadwise.mintlify.app/false-positives#rules-hidden-by-default), so add `--all-findings` to see it.

```text
report.ts:6:43 [service-query-in-loop #683b1ea79177] high
  Why: `loadOrder()` can run a database call while processing an item (pool.query in orders.ts:4).
```

See [the two files and a batched rewrite](#why-use-it-alongside-an-ai-reviewer) or try the [bundled exercise](#try-it-on-a-bundled-example) without your own project code.

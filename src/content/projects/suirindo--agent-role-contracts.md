---
repo: "suirindo/agent-role-contracts"
name: "agent-role-contracts"
description: "Catch out-of-scope coding-agent tasks, declared self-review, and stale handoffs before execution. Offline, model-agnostic Node.js CLI."
readmeQualityOk: true
url: "https://github.com/suirindo/agent-role-contracts"
homepage: "https://netsujo.jp/en/products/agent-role-contracts"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [98]
topics: ["agent-governance", "ai-agents", "cli", "developer-tools", "multi-agent", "nodejs", "validation", "workflow", "agent-handoffs", "coding-agents"]
stars: 12
forks: 0
openIssues: 20
closedIssues: 19
watchers: 0
contributors: 3
recentReleases: 5
createdAt: "2026-09-30T06:35:51Z"
lastCommitAt: "2026-12-28T09:58:03Z"
lastReleaseAt: "2026-11-04T03:51:45Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "funded", "release_machine"]
healthScore: 88
undervaluedScore: 52
maintainers: ["suirindo", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/754045b7f86c1960b13bc80e7bfa2b94f59de79931c08f745faa059666959610/suirindo/agent-role-contracts"
fundingLinks: ["GITHUB:https://github.com/netsujo-inc"]
discussionCount: 1
postedAt: "2026-10-31T07:53:30.293Z"
---

# Agent Role Contracts

**Opt-in preview 1.1.0-rc.1 (npm `next`).** Stable 1.0.x has neither the recovery API nor its demo. Inspect a wrong target in a new, empty project: `npm install --ignore-scripts --save-exact @netsujo/agent-role-contracts@1.1.0-rc.1`, then `node node_modules/@netsujo/agent-role-contracts/examples/recovery/demo.mjs`. From the root of this source tree, run `node examples/recovery/demo.mjs`. [validateTaskRecovery](https://github.com/suirindo/agent-role-contracts/blob/HEAD/docs/TASK-RECOVERY.md) checks declarations offline. A valid record can still require compensation. It never authorizes execution. The stable 1.0.1 examples below remain pinned. An optional embedded [runtime gate](https://github.com/suirindo/agent-role-contracts/blob/HEAD/docs/RECOVERY-RUNTIME.md) is available as `@netsujo/agent-role-contracts/runtime/recovery`; it never sends anything itself. **Do not use the runtime gate from 1.1.0-rc.0:** after a power loss it can send twice.

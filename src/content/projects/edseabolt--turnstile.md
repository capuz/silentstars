---
repo: "edseabolt/turnstile"
name: "turnstile"
description: "Agent pipeline enforcement for OpenCode and Claude Code: plan approval, test gates, and a tamper-evident audit trail — enforced by hooks, not prompts."
readmeQualityOk: true
url: "https://github.com/edseabolt/turnstile"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [90]
topics: ["agent-pipeline", "opencode", "opencode-plugin", "typescript", "ai-agents", "developer-tools", "policy-enforcement", "quality-gates", "audit-trail", "claude-code"]
stars: 7
forks: 2
openIssues: 12
closedIssues: 199
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-10-09T02:51:05Z"
lastCommitAt: "2026-12-12T21:30:47Z"
lastReleaseAt: "2026-10-21T17:57:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 65
maintainers: ["edseabolt", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1411199869/91999ce6-c77a-45a9-b61a-25f311743472"
---

# turnstile

**Gates the runtime enforces, not requests the model can ignore.**

Turnstile is an [OpenCode](https://opencode.ai) v2 plugin that runs your work
through an enforced pipeline: planner → plan-reviewer → executor →
test-runner → reviewer. Like its namesake, an agent can't proceed until each
stage pays the toll: a plan, an approval, a green test run. The journal is
the receipt. The same gates also run on Claude Code through command hooks;
see [Claude Code adapter](#claude-code-adapter).

A real run: the two red `BLOCKED by turnstile:` lines flip green once the
plan approval and verified `GATE: PASS` land. Every decision appends to
the journal database.

**What you see:**

```text
BLOCKED by turnstile: no plan approval for ".opencode/plans/issue-42.md". …
VERDICT: APPROVE crit=0 high=0 med=2 low=1
GATE: PASS tests=12 passed=12 failed=0
```

Blocked (red), then approved (green), then tests pass (green). You never
type any of this: the markers are the machine's language. Subagents emit
them, turnstile checks them, and your only vocabulary is plain prompts.

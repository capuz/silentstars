---
repo: "azalio/map-framework"
name: "map-framework"
description: "Plan-then-build AI coding for Claude Code & Codex CLI — you approve the plan before the model writes a line of code. SPEC → PLAN → TEST → CODE → REVIEW → LEARN"
readmeQualityOk: true
url: "https://github.com/azalio/map-framework"
language: "Python"
languages: ["Python"]
languagePcts: [87]
topics: ["ai-coding", "ai-planning", "claude-code", "code-review", "codex-cli", "developer-tools", "llm-agents", "python"]
stars: 143
forks: 9
openIssues: 0
closedIssues: 322
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2025-10-06T18:53:34Z"
lastCommitAt: "2026-12-21T11:04:30Z"
lastReleaseAt: "2025-11-07T18:26:08Z"
status: "thriving"
tags: []
healthScore: 100
undervaluedScore: 44
maintainers: ["azalio", "yvasiyarov", "thenthenthen12"]
openGraphImageUrl: "https://opengraph.githubassets.com/0b490ddfa8f5c4b0eb9943b2862c7c143cb3a93c116ee3afa852313216f66ade/azalio/map-framework"
---

After `mapify upgrade`, Claude can invoke any MAP skill through the Skill tool on your behalf except `/map-release`, which remains manual-only. Workflow confirmation gates still apply; `/map-upgrade` requires explicit consent for a major version.

## Why MAP Exists

Most AI agents rush straight to code — fast wrong answers, silent rework.

Common failure modes MAP eliminates:

- AI silently makes architecture decisions you did not approve.
- One prompt produces a large diff that is hard to review.
- Tests are written around the generated implementation, including its mistakes.
- The output compiles, but you cannot explain why the design is correct.
- The next session forgets the gotchas you already paid to discover.

MAP moves engineering judgment earlier: write down the behavior, split the work into small contracts, verify each stage, review against the spec, and save lessons for the next run.

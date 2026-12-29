---
repo: "yogthos/opencode-team-solve"
name: "opencode-team-solve"
description: "team-solve style orchestrator for opencode"
readmeQualityOk: true
url: "https://github.com/yogthos/opencode-team-solve"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-12-28T18:03:48Z"
lastCommitAt: "2026-12-29T17:39:04Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 21
maintainers: ["yogthos"]
openGraphImageUrl: "https://opengraph.githubassets.com/e9b9f41fde2505e38a9f2562ad288932c60716bcc8ac5ff33c60489472e5ff2c/yogthos/opencode-team-solve"
---

# opencode-team-solve

An OpenCode (V2) plugin: you chat with an **architect**, and the architect runs a
team of fresh-context roles on the work — a planner, two independent ideators
(architecture & design, implementation details), a solver, two reviewers
(architecture & design, implementation details), a repairer and a judge —
coordinated through an on-disk ledger, with the work checked before the run
passes.

The method is [GVS5H](https://github.com/slee-persis/GVS5H) (Lee, 2026):
ledger-based zero-shot self-orchestration — every role is the same model in a
fresh context, state lives in `plan.md` / `notes.md` / the diff, never in a
chat transcript. The engineering is [memdoor's team-solve
workflow](https://github.com/guregodevo/memdoor): a `task.md` the planner
settles (Prompt / Deliverable / **Check** / Scope / Done when), the Check as
ground truth, tool-less reviewers, a judge that saw none of the team's
reasoning, and "a step is done when its file is".

## Install

From a local checkout (what this repo is):

```bash
npm install
npm run build
```

Load it by adding the checkout directory to `plugins` in
`opencode.json(c)` (global or per project):

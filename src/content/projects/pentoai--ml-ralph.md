---
repo: "pentoai/ml-ralph"
name: "ml-ralph"
description: "Autonomous ML agent for running experiments using Claude."
readmeQualityOk: true
url: "https://github.com/pentoai/ml-ralph"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["agents", "aicoding", "claude-code", "codex", "python", "ralph", "wandb", "machine-learning"]
stars: 43
forks: 4
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 10
recentReleases: 3
createdAt: "2026-01-26T17:21:37Z"
lastCommitAt: "2026-12-03T02:53:35Z"
lastReleaseAt: "2026-10-28T02:01:08Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 53
maintainers: ["steer-by-pento-ai[bot]", "leopiney"]
openGraphImageUrl: "https://opengraph.githubassets.com/dd6407f451b62bbbc2465f6276e4aa07bd9f8a9a1d1f7790f7a4efb089c25221/pentoai/ml-ralph"
---

# ml-ralph

An autonomous ML research loop that does not take the agent's word for its results. ml-ralph runs the experiment loop in the background (planning, execution, analysis, learning extraction) and scores, reviews and gates every result itself.

You operate it from the **CLI**, from any **MCP client** (Claude Code, pi, an IDE) or in a small **TUI**. All three call the same operations, and the run is a background process: it keeps going when you disconnect.

## Getting started

```bash
cd my-ml-project            # a git repository with at least one commit
bunx @pentoai/ml-ralph init
bunx @pentoai/ml-ralph status
```

`status` prints a setup checklist and the one thing to do next. A project is ready when it has:

1. a PRD in `.ml-ralph/prd.json` (problem, goal, success criteria);
2. an eval contract: `.ml-ralph/eval/evaluate.py` and `.ml-ralph/eval/contract.json` (metric, seeds, thresholds, baseline score);
3. your approval: `ml-ralph approve`;
4. optionally, a sealed holdout outside the project (`ml-ralph holdout set <path>`) and budget caps. Without a holdout a run can promote candidates but never complete.

`ml-ralph manual` explains each step. Then:

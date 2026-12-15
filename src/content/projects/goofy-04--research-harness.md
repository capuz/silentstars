---
repo: "GOOFY-04/research-harness"
name: "research-harness"
description: "A multi-loop agent framework for long-horizon research with iterative review, execution-driven repair, and pluggable skills."
originalDescription: "A multi-loop agent framework for long-horizon research with iterative review, execution-driven repair, and pluggable skills."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/GOOFY-04/research-harness"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["agent-framework", "llm-agents", "research-automation", "workflow-orchestration"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-06-06T14:25:20Z"
lastCommitAt: "2026-12-15T10:03:12Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 83
undervaluedScore: 44
maintainers: ["GOOFY-04"]
openGraphImageUrl: "https://opengraph.githubassets.com/45dfb5341866a8ee718d6e00eefba22bf5e1c21ca0af3150bd93df74ef9ef77a/GOOFY-04/research-harness"
---

# research-harness

External research evaluation supports ASI-Bench, AstaBench, ResearchGym, ResearchClawBench, and AI4Sci-Bench. The current session can take part in experiments turn by turn through a local file queue. For run conditions, public dev-set re-testing, and scoring limitations, see the [Research evaluation integration guide](https://github.com/GOOFY-04/research-harness/blob/HEAD/docs/BENCHMARKS.md).

For tasks with clear evaluation metrics, you can use `python main.py autoresearch run` to iterate over parameters or programs within a fixed budget. The framework records each candidate, its measured values, and the basis for promotion, and supports independent held-out evaluation. For usage, cross-scenario comparison results, and the Autoresearch Bench scoring criteria, see the [Autonomous experiment guide](https://github.com/GOOFY-04/research-harness/blob/HEAD/docs/AUTORESEARCH.md).

## One-click deployment

Run a single command in the repository root to create or reuse a Python virtual environment, install dependencies, create `.env`, clone or fast-forward update the private OpenCode fork, install Bun dependencies, run integration checks, and start the research CLI:

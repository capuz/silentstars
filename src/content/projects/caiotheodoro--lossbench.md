---
repo: "caiotheodoro/lossbench"
name: "lossbench"
description: "Expected-loss evaluation and control for agents that touch money. Severity-weighted, trajectory-level benchmark (reconciliation, payment repair, settlement risk) + record->calibrate->decide->escalate->replay control plane."
readmeQualityOk: true
url: "https://github.com/caiotheodoro/lossbench"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["agent-safety", "benchmark", "llm-evaluation", "risk-management"]
stars: 5
forks: 0
openIssues: 21
closedIssues: 8
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-16T06:45:55Z"
lastCommitAt: "2026-12-09T17:12:01Z"
lastReleaseAt: "2026-09-06T00:32:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 85
undervaluedScore: 43
maintainers: ["caiotheodoro", "devin-ai-integration[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2009bd79a0b36866179fe481263ef998e9413306eb3c034f2b8bbc66078d49cf/caiotheodoro/lossbench"
---

&nbsp;LossBench

Expected loss is the probability of an error times the cost of its severity.
A rare, severe error and a frequent, mild one can carry the same expected loss.
A pass rate counts each of them as one error.

Accuracy and token cost are the wrong objectives for production agents. The
useful objective is expected operational loss: severity-weighted, calibrated,
auditable. LossBench is the open benchmark that scores it and the control
plane that acts on it — with the same trajectory contracts on both sides.

- **Evaluation half**: seeded finance back-office benchmarks (reconciliation,
  payment repair, settlement risk) with verifier-as-oracle ground truth,
  severity-weighted loss, cost-sensitivity analysis, and outcome-verified
  scoring (pass^k, Trajectory Proper Score, false-success detection).
- **Control half**: record -> calibrate -> decide -> escalate -> replay.
  Library, CLI, HTTP service, LangGraph middleware, and DeepSeek Harness
  plugin bridge, all over an append-only, hash-chained audit ledger.

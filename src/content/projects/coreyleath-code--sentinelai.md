---
repo: "CoreyLeath-code/SentinelAI"
name: "SentinelAI"
description: "Reproducible AI drift-monitoring reference system with PSI/KS decision logic, Go ingestion, C++ drift computation, Python services, observability, and seeded benchmark evidence."
readmeQualityOk: true
url: "https://github.com/CoreyLeath-code/SentinelAI"
language: "Python"
languages: ["Python"]
languagePcts: [64]
stars: 41
forks: 1
openIssues: 8
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2025-12-26T08:08:55Z"
lastCommitAt: "2026-12-08T17:56:38Z"
lastReleaseAt: "2026-11-11T18:23:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 42
maintainers: ["CoreyLeath-code"]
openGraphImageUrl: "https://opengraph.githubassets.com/320863bebdfbbc3af266aa88444c1547d83aa3d85d791405b57f33fe3da9fbec/CoreyLeath-code/SentinelAI"
---

# SentinelAI — Reproducible Drift-Monitoring Reference System

## Reviewer map

| Question | Evidence |
|---|---|
| What drift is measured? | [Formal decision rule](#formal-decision-rule--contract-v2) and [evidence snapshot](#historical-v1-evidence-snapshot) |
| How can I reproduce measurements? | [Benchmark scope](#benchmark-scope-and-reproducibility) and [`benchmarks/`](https://github.com/CoreyLeath-code/SentinelAI/blob/HEAD/benchmarks/) |
| How is service behavior tested? | [`tests/`](https://github.com/CoreyLeath-code/SentinelAI/blob/HEAD/tests/) and [CI workflows](https://github.com/CoreyLeath-code/SentinelAI/blob/HEAD/.github/workflows/) |
| What is optional infrastructure? | [AWS telemetry mirror](#-aws-telemetry-mirror--amazon-data-firehose--s3) and [configuration](#️-configuration) |

**Measurement boundary:** the synthetic Python reference benchmark does not measure native C++ execution, network p95 latency, or real-world drift classification quality.

---
repo: "traceopt-ai/traceml"
name: "traceml"
description: "Find why PyTorch training is slow, compare runs, and catch performance regressions in CI."
readmeQualityOk: true
url: "https://github.com/traceopt-ai/traceml"
homepage: "https://traceopt.ai/"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["pytorch", "ddp", "distributed-training", "gpu", "pytorch-lightning", "deep-learning", "mlops", "ray", "cuda", "dataloader"]
stars: 191
forks: 57
openIssues: 29
closedIssues: 233
watchers: 4
contributors: 24
recentReleases: 0
createdAt: "2025-08-17T12:46:51Z"
lastCommitAt: "2026-12-27T10:34:26Z"
lastReleaseAt: "2026-07-29T13:37:52Z"
status: "thriving"
tags: ["needs_contributors"]
healthScore: 95
undervaluedScore: 43
maintainers: ["abhinavsriva", "Pendu", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6f242eb45a09dcfd19829d98937cb0b7e90e042e8862d08628c24b427e044c57/traceopt-ai/traceml"
discussionCount: 3
---

# TraceML

**Diagnose slow PyTorch training. Compare runs and catch performance regressions.**

**Works automatically with:**
[Hugging Face Trainer](https://docs.traceopt.ai/user_guide/integrations/huggingface/) ·
[PyTorch Lightning](https://docs.traceopt.ai/user_guide/integrations/lightning/) ·
[RF-DETR](https://docs.traceopt.ai/user_guide/integrations/rfdetr/)

**Reports into:**
[Weights & Biases](https://docs.traceopt.ai/user_guide/integrations/wandb/) ·
[MLflow](https://docs.traceopt.ai/user_guide/integrations/mlflow/)

[**Quickstart**](#quickstart) ·
[**Integrations**](#integrations) ·
[**Distributed training**](#distributed-training-and-straggler-detection) ·
[**Live telemetry**](#live-telemetry-export) ·
[**Compare runs**](#compare-runs) ·
[**Documentation**](https://docs.traceopt.ai/)

⭐ If TraceML helps you find a bottleneck, please
[star the repository](https://github.com/traceopt-ai/traceml).

TraceML breaks down training-step time, identifies likely bottlenecks,
and saves reports for comparison or CI.

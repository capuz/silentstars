---
repo: "amortized-ai/amortized"
name: "amortized"
description: "Build task models that replace frontier API calls"
readmeQualityOk: true
url: "https://github.com/amortized-ai/amortized"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [59, 35]
topics: ["fine-tuning", "llm", "lora", "synthetic-data", "trl", "vllm", "task-models"]
stars: 11
forks: 5
openIssues: 65
closedIssues: 231
watchers: 0
contributors: 11
recentReleases: 4
createdAt: "2026-06-01T19:52:36Z"
lastCommitAt: "2026-12-18T22:17:10Z"
lastReleaseAt: "2026-11-13T20:58:27Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 93
undervaluedScore: 62
maintainers: ["eshwarprasadS", "BetaGoal", "xingliu-netizen"]
openGraphImageUrl: "https://opengraph.githubassets.com/fb3323c60eada063e14a70e47863fa77a13926cb276ea74a01bc50c9f7e3865e/amortized-ai/amortized"
---

# amortized

*Build task models that replace frontier API calls*

---

Every AI agent has tasks that don't need a frontier model. Classification, extraction, routing, summarization — these are specific, repeatable, and learnable. A small fine-tuned model can do them faster, cheaper, and more reliably than a general-purpose API.

**Amortized builds these task models.** You describe the task, it generates training data from a teacher model, fine-tunes a small student model, and evaluates whether the student matches the teacher. The result: a model you own that runs on your infrastructure, costs a fraction per inference, and doesn't break when the API provider changes.

The name comes from finance — amortization spreads a large upfront cost across many future uses. Here, the "cost" is the frontier model's capability, and the "uses" are every future inference by the cheaper task model.

## Prerequisites

- Python 3.12+
- [uv](https://docs.astral.sh/uv/) (Python package manager)
- Node.js 18+ and npm
- A Kubernetes cluster (for deployment)
- PostgreSQL
- MLflow (for artifact tracking)
- S3-compatible storage (e.g., MinIO)

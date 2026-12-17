---
repo: "LerianStudio/helm"
name: "helm"
description: "Official Helm charts for deploying Midaz, Reporter, Tracer and the full ecosystem of plugins and services from Lerian Studio on Kubernetes."
readmeQualityOk: true
url: "https://github.com/LerianStudio/helm"
homepage: "https://docs.lerian.studio"
language: "Go Template"
languages: ["Go Template"]
languagePcts: [90]
topics: ["financial-infrastructure", "fintech", "helm", "helm-charts", "kubernetes", "ledger", "microservices", "mongodb", "opentelemetry", "payments"]
stars: 8
forks: 4
openIssues: 17
closedIssues: 108
watchers: 2
contributors: 35
recentReleases: 0
createdAt: "2024-05-03T12:36:24Z"
lastCommitAt: "2026-12-17T22:53:10Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 97
undervaluedScore: 82
maintainers: ["lerian-studio", "fredcamaral", "lerian-studio-midaz-push-bot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2d8baff0d532b17149fa96995d5196842081c3b7a29eeda527d1fed9cff65a8d/LerianStudio/helm"
---

# Lerian Studio Helm Charts

## Chart Maintenance

- Chart contract: [the Helm chart standard](https://github.com/LerianStudio/shared-workflows-public/blob/main/docs/helm-chart-standard.md), validated by the shared `helm-chart-standard` workflow ([`.github/workflows/helm-chart-standard.yml`](https://github.com/LerianStudio/helm/blob/HEAD/.github/workflows/helm-chart-standard.yml)); this repository's exceptions live in [`.github/configs/helm-chart-standard.yml`](https://github.com/LerianStudio/helm/blob/HEAD/.github/configs/helm-chart-standard.yml)
- Running it locally against this repository: see [`docs/helm-chart-standard.md`](https://github.com/LerianStudio/helm/blob/HEAD/docs/helm-chart-standard.md#this-repository)
- A chart's own render contract: `helm unittest charts/<chart>` (suites under `charts/<chart>/tests/`)

CI enforces the static contract and render gate. Required production secrets are represented by dummy sample values under `.github/configs/helm-render-values/` only so charts can render in CI without publishing credentials.

### Midaz Helm Chart

See the [official documentation](https://docs.lerian.studio/en/products/midaz/deployment) for deployment guides.

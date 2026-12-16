---
repo: "marcopaga/tekton-pipeline-and-task-test"
name: "tekton-pipeline-and-task-test"
description: "This Demo repository will deploy and configure a Tekton CI System. It uses GitHub Actions to validate the Tekton config on every commit."
readmeQualityOk: true
url: "https://github.com/marcopaga/tekton-pipeline-and-task-test"
homepage: "https://marco-paga.eu/articles/"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["tekton", "flux", "github-actions", "tasks", "testing"]
stars: 6
forks: 3
openIssues: 1
closedIssues: 3
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2021-09-06T15:00:03Z"
lastCommitAt: "2026-12-16T15:48:25Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 94
undervaluedScore: 55
maintainers: ["marcopaga"]
openGraphImageUrl: "https://opengraph.githubassets.com/8e544ab3f71fd9b554ea24164c93edcaed45e5705871300b8d89c438cc1d3e08/marcopaga/tekton-pipeline-and-task-test"
discussionCount: 0
---

# Tekton CI Demo

A self-contained demo of a Tekton CI system, deployed with Flux GitOps onto a throwaway k3d cluster. A secret-free GitHub Actions workflow rebuilds the cluster on every push to `main` and proves the whole chain end to end: Flux reconciles the Tekton stack, a sample PipelineRun finishes, and a simulated GitLab webhook kicks off a second, parameterized PipelineRun.

## Components

| Component | Version | Role |
|---|---|---|
| Tekton Pipelines | v1.19.0 | Pipeline runtime |
| Tekton Dashboard | v0.75.0 | Web UI |
| Tekton Triggers | v0.37.5 | Event-driven PipelineRuns from GitLab webhooks |
| Flux | v2.10.2 | GitOps reconciliation |
| k3d | v5.9.0 | Local Kubernetes clusters |

Four Kustomizations deploy in dependency order. `tekton-base` brings up the runtime and dashboard, `tekton-tasks` imports tasks from the Tekton Catalog, then `tekton-triggers` and `tekton-ci-config` add the event entry point and the demo pipelines.

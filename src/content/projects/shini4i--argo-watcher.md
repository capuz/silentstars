---
repo: "shini4i/argo-watcher"
name: "argo-watcher"
description: "Wait for Argo CD deployments from CI/CD pipelines. Verify that the exact image you built is running, receive a deployment result, and fail your pipeline if deployment fails. Includes an optional GitOps updater and deployment dashboard."
readmeQualityOk: true
url: "https://github.com/shini4i/argo-watcher"
homepage: "https://argo-watcher.readthedocs.io/"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [60, 32]
topics: ["argocd", "gitops", "pipelines", "kubernetes", "automation", "ci-cd", "devops", "continuous-delivery", "deployment-automation", "deployment-status"]
stars: 107
forks: 4
openIssues: 1
closedIssues: 91
watchers: 3
contributors: 6
recentReleases: 0
createdAt: "2022-03-14T21:49:57Z"
lastCommitAt: "2026-12-22T12:40:28Z"
lastReleaseAt: "2022-06-13T14:34:05Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 97
undervaluedScore: 45
maintainers: ["shini4i", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ed68e1e0db3e3619e783452af1a4e36f183f76ef7b9de8501b1ff25ca0785efa/shini4i/argo-watcher"
discussionCount: 0
---

# Argo Watcher

**Wait for an Argo CD deployment from your CI pipeline, and learn whether the image you just built rolled out.**

Argo Watcher tracks Argo CD deployments for CI/CD pipelines. After a pipeline builds and pushes an image, the Argo Watcher client waits for that exact image to be deployed and exits with success or failure, so the pipeline can act on it. A feedback loop for your GitOps workflow, with an optional built-in GitOps updater.

## The problem

A CI pipeline builds an image, pushes it, and updates a Git repository. Argo CD picks the change up and deploys it — and the pipeline never learns the outcome. Did the rollout succeed? Did it fail? It reports success either way.

## The solution

Argo Watcher watches the Argo CD application for the images the pipeline just built and reports the deployment's final state back to it, turning an asynchronous process into a result the pipeline can branch on.

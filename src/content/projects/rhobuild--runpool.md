---
repo: "rhobuild/runpool"
name: "runpool"
description: "Self-hosted GitHub Actions runners that scale on a single Docker host: a fresh runner for every job, without Kubernetes."
readmeQualityOk: true
url: "https://github.com/rhobuild/runpool"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["actions-runner", "autoscaling", "ci", "ci-cd", "devops", "docker", "ephemeral-runners", "github-actions", "github-actions-runner", "golang"]
stars: 407
forks: 0
openIssues: 1
closedIssues: 6
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-17T23:21:00Z"
lastCommitAt: "2026-12-29T14:31:46Z"
lastReleaseAt: "2026-09-02T22:48:27Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 97
undervaluedScore: 24
maintainers: ["KrozT"]
openGraphImageUrl: "https://opengraph.githubassets.com/60895ff9321c77aacebc9aebcbc6e75d317bff4fc33d33c874941f60ab564da1/rhobuild/runpool"
---

# Runpool

> **Important**
>
> Version 2 is being built on this branch, and is not released yet. Since
> 25 December 2026, GitHub gives no jobs to the runner in the image of 1.3.0,
> the latest release.

Runpool runs self-hosted GitHub Actions runners on a single Docker host,
without Kubernetes. Every job gets a fresh, ephemeral runner in a capsule, a
container of its own, and the number of runners scales with the jobs that
wait, up to the limit that you set for the host. A restart of Runpool loses
no job that it accepted, and a repository can keep a cache between its jobs.

## Architecture

```mermaid
flowchart LR
    provider["GitHub Actions scale sets"] -->|"durable deliveries"| controller["Runpool controller"]
    controller -->|"Moby API"| host["Docker Engine 28+"]
    host --> capsule["Per-job capsule"]
    host --> gateway["Per-job egress gateway"]
    capsule -->|"DNS and HTTP proxy"| gateway
    capsule --> runtime["Runner + dockerd + job containers"]
    state[("SQLite state")] --- controller
    cache[("Repository cache lane")] -. "optional" .- capsule
```

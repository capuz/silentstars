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
lastCommitAt: "2026-12-29T16:57:00Z"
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

Runpool runs self-hosted runners of GitHub Actions on one Linux machine with
Docker, and without Kubernetes. Each job gets a runner of its own, in a container
that has its own Docker and is removed after it. As many jobs run at once as fit
in the machine by the size that you give them, and the others wait at GitHub.

## How it works

```mermaid
flowchart LR
    github["GitHub Actions"] <-->|"jobs that wait, new runners"| controller["Controller"]
    controller -->|"makes and removes"| job["Container of one job:<br/>runner and its own Docker"]
    controller -->|"makes and removes"| gateway["Gateway of that job"]
    job -->|"all that it sends"| gateway
    gateway -->|"public addresses alone"| internet["Internet"]
    state[("State")] --- controller
    cache[("Cache volume")] -. "optional" .- job
```

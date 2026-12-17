---
repo: "openshift-psap/serveit-studio"
name: "serveit-studio"
description: "Automated LLM inference optimization for Kubernetes"
readmeQualityOk: true
url: "https://github.com/openshift-psap/serveit-studio"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [61, 21]
stars: 19
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-06-22T07:19:12Z"
lastCommitAt: "2026-12-17T11:23:24Z"
lastReleaseAt: "2026-08-11T11:14:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 40
maintainers: ["bbenshab"]
openGraphImageUrl: "https://opengraph.githubassets.com/f3e04104e8643325bd4d461e4f91c1330028cf8122abf1b71ece306814d00e03/openshift-psap/serveit-studio"
---

Find the optimal vLLM configuration for your hardware, model, and workload — automatically.

---

ServeIt Studio deploys real vLLM instances on your cluster, sweeps configurations across aggregated, prefill/decode disaggregated (PD), and expert parallel (EP) architectures, tunes engine parameters from first principles, and returns the optimal setup — ranked by TTFT, throughput, or both.

### Table of Contents

- [Screenshots](#screenshots)
- [How It Works](#how-it-works)
- [Workload Configuration](#workload-configuration)
- [Prerequisites](#prerequisites)
- [Deployment](#deployment)
  - [Quick Start](#quick-start)
  - [Deployment Modes](#deployment-modes)
  - [Common Commands](#common-commands)
  - [Remote Clusters](#remote-clusters)
- [AI-Assisted Deployment](#ai-assisted-deployment)
  - [Setup (Claude Code / Cursor)](#setup)
  - [What the Skill Does](#what-the-skill-does)
  - [API Reference](#api-reference)
- [Network Types & Prerequisites](#network-types--prerequisites)
- [Metrics](#metrics)
- [Project Structure](#project-structure)
- [License](#license)

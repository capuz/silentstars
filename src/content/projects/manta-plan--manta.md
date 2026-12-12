---
repo: "manta-plan/manta"
name: "manta"
description: "Open-source platform for energy system modelling, workflow orchestration, and results exploration - built for transparent, interoperable, enterprise-grade planning."
readmeQualityOk: true
url: "https://github.com/manta-plan/manta"
homepage: "https://manta-plan.org/"
language: "TypeScript"
languages: ["TypeScript", "Python"]
languagePcts: [56, 42]
stars: 48
forks: 15
openIssues: 212
closedIssues: 254
watchers: 1
contributors: 14
recentReleases: 0
createdAt: "2026-07-14T19:00:29Z"
lastCommitAt: "2026-12-12T18:57:48Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 87
undervaluedScore: 38
maintainers: ["mikoding9", "muharyman", "brynpickering"]
openGraphImageUrl: "https://opengraph.githubassets.com/3fd17cee32c9437e75a0cf8d8c4054f148a998c5c43c60c9504806d53316e4dd/manta-plan/manta"
discussionCount: 1
---

# Manta

Manta is an open-source energy modeling tool, designed to make cutting-edge energy models accessible to all.

For more details on the vision and roadmap, see our website: https://manta-plan.org/

> **Note**
>
> This repository and the instructions below are for **developers**.
> If you want to use Manta or join as a beta tester, please wait for the MVP, which will be available at a public URL in the near future.

## Running Manta locally

The quickest way to try Manta is to run the whole stack (frontend, backend and all supporting services) in Docker.
If you want to work on the backend or frontend, see [Development setup](#development-setup) below instead.

### Prerequisites

- [Docker](https://docs.docker.com/get-docker/) with Docker Compose (Docker Desktop includes it; on Linux, add the [Compose plugin](https://docs.docker.com/compose/install/linux/))

### 1. Clone the repository

```bash
git clone https://github.com/manta-plan/manta.git
cd manta
```

### 2. Start Manta

From the repo root:

```bash
docker compose -f docker/compose-dev-fullstack.yaml --env-file backend/.env up --build
```

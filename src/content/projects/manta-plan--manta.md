---
repo: "manta-plan/manta"
name: "manta"
description: "Open-source platform for energy system modelling, workflow orchestration, and results exploration - built for transparent, interoperable, enterprise-grade planning."
readmeQualityOk: true
url: "https://github.com/manta-plan/manta"
homepage: "https://manta-plan.org/"
language: "TypeScript"
languages: ["TypeScript", "Python"]
languagePcts: [60, 38]
stars: 56
forks: 19
openIssues: 219
closedIssues: 394
watchers: 2
contributors: 14
recentReleases: 0
createdAt: "2026-07-14T19:00:29Z"
lastCommitAt: "2026-12-29T10:09:43Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 90
undervaluedScore: 38
maintainers: ["muharyman", "Fakhriyramadhan25", "brynpickering"]
openGraphImageUrl: "https://opengraph.githubassets.com/6d27dec517c03e61491f31bd115a8d420fa5b94132584c5053063ba5cee3d95e/manta-plan/manta"
discussionCount: 1
---

# Manta

Manta is an open-source platform, designed to make open-source energy modelling tools accessible to all.

For more details on the vision and roadmap, see our website: [https://manta-plan.org/](https://manta-plan.org/), and join the conversation on the [Manta community](https://community.manta-plan.org/).

> **Note**
>
> This repository and the instructions below are for **developers**.
> If you want to use Manta or join as a beta tester, please wait for the MVP, which will be available at a public URL in the near future.

The [documentation](https://manta-plan.readthedocs.io/en/latest/) explains what Manta is, how it works, and what we plan to add.

## Running Manta locally

The quickest way to try Manta is to run the whole stack (frontend, backend, and all supporting services) in Docker.
If you want to work on the backend or frontend, see [Development setup](#development-setup) below instead.

### Prerequisites

- [Docker](https://docs.docker.com/get-docker/) with Docker Compose (Docker Desktop includes it; on Linux, add the [Compose plugin](https://docs.docker.com/compose/install/linux/))

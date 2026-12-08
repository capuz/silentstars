---
repo: "MISP/misp-docker"
name: "misp-docker"
description: "A production ready Dockered MISP"
readmeQualityOk: true
url: "https://github.com/MISP/misp-docker"
language: "Shell"
languages: ["Shell", "Dockerfile"]
languagePcts: [71, 21]
stars: 409
forks: 205
openIssues: 2
closedIssues: 242
watchers: 28
contributors: 86
recentReleases: 0
createdAt: "2023-12-05T11:05:27Z"
lastCommitAt: "2026-12-08T13:44:13Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 95
undervaluedScore: 40
maintainers: ["ostefano", "Diogo-Rego", "monjiapawne"]
openGraphImageUrl: "https://opengraph.githubassets.com/af97751282e1f7c0ed6166037a3c8eff84275a78fa0a485335d3c6ec7e8982f8/MISP/misp-docker"
---

# MISP Docker images

A production ready Docker MISP image (formerly hosted at <https://github.com/ostefano/docker-misp>, now deprecated) loosely based on CoolAcid and DSCO builds, with nearly all logic rewritten and verified for correctness and portability.

Notable features:

- MISP and MISP modules are split into two different Docker images, `misp-core` and `misp-modules`
- Optional [MISP-Guard](https://github.com/MISP/misp-guard) container to filter traffic and enforce sharing policies via mitmproxy.

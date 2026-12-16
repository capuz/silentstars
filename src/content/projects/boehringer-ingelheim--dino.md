---
repo: "Boehringer-Ingelheim/dino"
name: "dino"
description: "DINO Is Not OBIC"
readmeQualityOk: true
url: "https://github.com/Boehringer-Ingelheim/dino"
language: "Shell"
languages: ["Shell", "Just"]
languagePcts: [65, 33]
topics: ["fedora", "linux", "oss", "sovereign-infrastructure", "sovereignty"]
stars: 5
forks: 2
openIssues: 7
closedIssues: 18
watchers: 0
contributors: 7
recentReleases: 1
createdAt: "2026-06-23T06:47:59Z"
lastCommitAt: "2026-12-16T14:42:36Z"
lastReleaseAt: "2026-12-02T01:43:35Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 92
undervaluedScore: 60
maintainers: ["renovate[bot]", "PfurtschellerP", "gerardcl"]
openGraphImageUrl: "https://opengraph.githubassets.com/dcdd450d9d2e03d88479d76ce84a6eba6f5c36144149f7f5b060ace3b09b4563/Boehringer-Ingelheim/dino"
---

# DINO *(DINO is not OBIC)*

DINO is a custom [bootc](https://github.com/bootc-dev/bootc) image built on top of [`ghcr.io/ublue-os/aurora-dx`](https://github.com/ublue-os/aurora-dx), customized and published for boehringer-ingelheim. It's built with the [Universal Blue](https://universal-blue.org/) image tooling (Containerfile + Just + GitHub Actions).

## Image Streams

The image is built from a single Containerfile on the digest-pinned `ghcr.io/ublue-os/aurora-dx:stable` base. `stable` is not built at all: it is a `latest` image that has run for at least two weeks, promoted unchanged.

| Tag | Comes from | Retention | Purpose |
| --- | --- | --- | --- |
| `latest` | builds of `main` | 28 days, at least 2 images | Integration testing |
| `stable` | promoted `latest` image, weekly | 28 days, at least 2 images | Production (recommended) |
| `feat-{name}`, `fix-{name}` | builds of `feat/*`, `fix/*` branches | Until the branch is deleted | Feature/fix testing |

`main` also rebuilds every Monday at 04:00 UTC, so `latest` gets a new image at least weekly even without commits (this also picks up Edge, Prisma and OneDrive updates).

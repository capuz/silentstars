---
repo: "kawadeomkar/homeserver"
name: "homeserver"
description: "3 machine stack homelab (router, server, nas)"
readmeQualityOk: true
url: "https://github.com/kawadeomkar/homeserver"
language: "Python"
languages: ["Python"]
languagePcts: [98]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2023-03-22T06:54:52Z"
lastCommitAt: "2027-01-01T11:27:28Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 89
undervaluedScore: 74
maintainers: ["kawadeomkar", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6b27d6203ab5ab3f6a2e513fe812d8134eb6eec945e5cfa47737326aa9fc22ba/kawadeomkar/homeserver"
postedAt: "2026-12-31T11:36:00.327Z"
---

# homeserver

Infrastructure repo for a small homelab: the Kubernetes manifests of a dozen self-hosted services, which Flux
applies, and the Ansible that builds the machines and the cluster they run on.

> **Status: built, and run on the real machines.** The Ansible configures the NAS and the Proxmox host, builds the
> cluster's VMs, installs Talos Linux on them and hands the cluster to Flux, which applies `k8s/`. Every role is
> tested against local fakes, and the whole chain has run on the home machines, with a NAS. The LAN reaches no app
> until its first-run setup is done (`scripts/runbooks/first-run.md`). See `CLAUDE.md` for the detailed
> architecture and the known landmines.

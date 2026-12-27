---
repo: "shikanime-labs/manifests"
name: "manifests"
description: "Ultra-efficient, production-grade Kubernetes manifests for self-hosted applications"
readmeQualityOk: true
url: "https://github.com/shikanime-labs/manifests"
language: "Lua"
languages: ["Lua", "Nix"]
languagePcts: [45, 24]
topics: ["kubernetes", "kustomize", "jellyfin", "flux", "gitops", "self-hosted"]
stars: 6
forks: 3
openIssues: 33
closedIssues: 452
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2022-01-23T21:25:17Z"
lastCommitAt: "2026-12-27T15:08:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 84
maintainers: ["shikanime", "yorha-operator", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/7235aaea57bd75ff4e31d5336106e5eb03415af9a3c272accbe187bf90c35eeb/shikanime-labs/manifests"
discussionCount: 1
---

# Manifests

Hey 🌸 I'm Shikanime Deva, this repository contains the Kubernetes manifests for
my clusters.

## What’s In Here

This repo is organized around Kustomize:

- `apps/` contains application manifests (bases, optional components, and
  per-cluster overlays)
- `clusters/` contains cluster entrypoints that compose shared cluster bits +
  app overlays
- `bootstraps/` contains cluster bootstrap inputs (controllers/operators
  installation lives here)
- `skaffold.yaml` provides renderable profiles that point at the cluster overlay
  entrypoints

### Repository Layout

#### Apps

Each app is typically structured like:

- `apps/<app>/base/`: app resources that are common everywhere
- `apps/<app>/components/`: optional Kustomize components (e.g. `tls/`, `ftp/`,
  `v4l/`)
- `apps/<app>/overlays/<cluster>/`: cluster-specific patches/config
- `apps/<app>/overlays/<cluster>-tailnet/`: cluster-specific overlays for the
  “tailnet” flavor (when applicable)

#### Clusters

Each cluster typically looks like:

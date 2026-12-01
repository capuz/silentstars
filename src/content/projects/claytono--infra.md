---
repo: "claytono/infra"
name: "infra"
description: "Personal infrastructure monorepo for homelab management and automation"
readmeQualityOk: true
url: "https://github.com/claytono/infra"
language: "Shell"
languages: ["Shell", "Python", "HCL"]
languagePcts: [36, 28, 20]
stars: 11
forks: 0
openIssues: 16
closedIssues: 42
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2016-06-03T11:19:41Z"
lastCommitAt: "2026-12-01T09:06:34Z"
status: "thriving"
tags: ["legacy_hero", "under_pressure"]
healthScore: 94
undervaluedScore: 67
maintainers: ["renovate[bot]", "claytono", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9473e71ec427793f3419c8629af6e9784a3daa55d81d8c7a20e856f4840d86dd/claytono/infra"
---

# Homelab Infrastructure

This is my personal infrastructure monorepo for managing my homelab environment.

## Structure

- **`ansible/`** - System configuration and provisioning
- **`esphome/`** - ESPHome device configurations and build tools
- **`kubernetes/`** - Kubernetes application manifests
- **`opentofu/`** - Cloud infrastructure (DNS, etc.)
- **`scripts/`** - Automation and tooling

## Development Environment

```bash
# Enter development environment
nix develop

# Install pre-commit hooks
pre-commit install

# Run linting
./scripts/lint
```

This repository is designed specifically for my environment and use cases.

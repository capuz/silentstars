---
repo: "Laisky/VPS"
name: "VPS"
description: "All services on my VPS by docker-compose"
readmeQualityOk: true
url: "https://github.com/Laisky/VPS"
language: "Python"
languages: ["Python"]
languagePcts: [81]
stars: 7
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2018-06-06T05:15:37Z"
lastCommitAt: "2026-12-25T03:55:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 100
undervaluedScore: 78
maintainers: ["Laisky", "gitchester", "aXenom"]
openGraphImageUrl: "https://opengraph.githubassets.com/2f6de6d22c96cca823dddfb2b366c0da5034dd4347fcddb9533f18a806656745/Laisky/VPS"
---

# VPS deployment source

The canonical operational source is organized by **machine, application, and
purpose**, rather than by a collection of top-level app names.

| Directory | Purpose |
| --- | --- |
| `configs/<host>/<app>/` | Public native templates, reference-only env files, host-specific settings |
| `configs/common/<app>/` | Shared configuration when its behavior is identical |
| `compose/<host>.yml` | Host service model |
| `compose/overlays/<host>/` | Narrow service overlays |
| `compose/observability/` | Explicit independently deployed role definitions |
| `docker/<app>/` | Image build contexts |
| `scripts/` | Credential-aware release and operational entrypoints |
| `tests/` | Native behavior, model-parity and migration regressions |
| `docs/` | Service runbooks and historical migration records |

B1, Home, FS and dev use host-specific 1Password service accounts and the
canonical launcher. **Never commit credential values.** Only public settings
and `op://` reference placeholders belong in this repository. Data directories,
existing generated identity material and runtime credentials remain outside Git.

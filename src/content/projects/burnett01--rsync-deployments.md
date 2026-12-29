---
repo: "Burnett01/rsync-deployments"
name: "rsync-deployments"
description: "GitHub Action for deploying code via rsync over ssh securely - used by 5k+ workflows!"
readmeQualityOk: true
url: "https://github.com/Burnett01/rsync-deployments"
homepage: "https://burnett01.github.io/rsync-deployments/"
language: "Shell"
languages: ["Shell"]
languagePcts: [94]
topics: ["rsync", "github", "github-actions", "github-action", "action", "actions", "deploy", "deployment", "ssh", "continuous-deployment"]
stars: 449
forks: 63
openIssues: 0
closedIssues: 50
watchers: 4
contributors: 6
recentReleases: 0
createdAt: "2019-12-04T15:05:39Z"
lastCommitAt: "2026-12-29T13:41:36Z"
lastReleaseAt: "2023-06-01T09:52:02Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 87
undervaluedScore: 25
maintainers: ["Burnett01"]
openGraphImageUrl: "https://opengraph.githubassets.com/92cce2bd1a17f6e5c373002b8ae306edc1b04e9692962c423695c7a01b59601b/Burnett01/rsync-deployments"
discussionCount: 18
---

# rsync deployments

This cross-platform GitHub Action deploys files in [`path`](#inputs) (relative to  `GITHUB_WORKSPACE`) to a remote folder via rsync over ssh. 

Use this action in a CD workflow which leaves deployable code in `GITHUB_WORKSPACE`, such [actions/checkout](https://github.com/actions/checkout).

The base-image of this action is very small and based on **Alpine 3.25.0** (no cache) which results in fast deployments.

Alpine version: [3.25.0](https://alpinelinux.org/posts/alpine-3.25.0-released/)
Rsync version: [3.5.2-r1](https://download.samba.org/pub/rsync/NEWS#3.5.2)

## Current Version: v10 (10.0.1)

### Release channels:

| Version | Purpose          | Immutable  | 
| ------- | ------------------ | ------------------ |
| ``@v10`` (recommended, LTS)  |  latest MAJOR (pointer to 10.MINOR.PATCH) | no |
| ``@10.0.1``  | latest MAJOR+MINOR+PATCH | yes |
| ``@v9`` | previous MAJOR (pointer to 9.MINOR.PATCH) | no |
| ``@9.0.5``  | previous MAJOR+MINOR+PATCH | yes |
| ``@v8`` (ESU)  | ESU MAJOR (pointer to 8.MINOR.PATCH) | no |
| ``@8.0.6``  | ESU MAJOR+MINOR+PATCH | yes |

You can also use ``@latest`` which always points to the latest MAJOR (currently ``v10``).

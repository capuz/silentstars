---
repo: "DeepBlueCLtd/RCO"
name: "RCO"
description: "Secure asset register. Log into dummy version using `20300`/`admin`"
readmeQualityOk: true
url: "https://github.com/DeepBlueCLtd/RCO"
homepage: "https://main-rco.herokuapp.com/"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [77, 20]
topics: ["assets-management", "secure", "hacktoberfest"]
stars: 5
forks: 11
openIssues: 19
closedIssues: 587
watchers: 1
contributors: 7
recentReleases: 2
createdAt: "2023-03-16T08:57:47Z"
lastCommitAt: "2026-12-22T08:23:07Z"
lastReleaseAt: "2026-12-04T17:53:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 97
undervaluedScore: 94
maintainers: ["IanMayo"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/614756519/1ee67342-f19d-462c-92e0-69e71bd2606b"
discussionCount: 0
---

# VAL

Secure asset register (Vault Asset Log)

# Production Installs

There are two ways to install VAL. The container image is usually the
easier one: it needs only podman (or Docker) on the host, with no Node,
yarn or build machine.

## Container image (recommended)

Since v1.2.0, each [GitHub Release](https://github.com/DeepBlueCLtd/RCO/releases)
attaches an image of VAL for linux/amd64. It is built for hosts without a
registry, such as RHEL 9 with podman, so it can travel on media:

- `rco-<version>-amd64.tar.gz`: the image (a `podman save` archive, in Docker
  image format)
- `rco-<version>-amd64.tar.gz.sha256`: its SHA-256
- `rco-<version>-amd64.spdx.json`: SBOM (SPDX)

Quick start, on the host, as the account that will run VAL (not root):

```bash
# 1. Check the tarball arrived intact
sha256sum -c rco-1.2.0-amd64.tar.gz.sha256       # rco-1.2.0-amd64.tar.gz: OK

# 2. Load it
podman load -i rco-1.2.0-amd64.tar.gz            # Loaded image: docker.io/library/rco:1.2.0

# 3. Try it on the bundled sample data (password `demo`)
podman run --rm -p 8000:8000 docker.io/library/rco:1.2.0
```

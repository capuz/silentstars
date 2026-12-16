---
repo: "icoretech/codex-docker"
name: "codex-docker"
description: "🐳 Multi-arch OpenAI Codex CLI Docker image built from official upstream releases (amd64/arm64)"
readmeQualityOk: true
url: "https://github.com/icoretech/codex-docker"
homepage: "https://x.com/icoretech_inc"
language: "Shell"
languages: ["Shell", "Dockerfile"]
languagePcts: [80, 20]
topics: ["amd64", "arm64", "cli", "codex", "codex-cli", "docker", "docker-image", "multiarch", "openai"]
stars: 12
forks: 3
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-03-06T00:25:56Z"
lastCommitAt: "2026-12-16T01:02:05Z"
status: "thriving"
tags: []
healthScore: 88
undervaluedScore: 59
maintainers: ["renovate[bot]", "masterkain"]
openGraphImageUrl: "https://opengraph.githubassets.com/864d9533ba467245a00712978c8138ddb8918bca86c7061e775320a89e04eb01/icoretech/codex-docker"
---

# Codex Docker

**OpenAI Codex CLI Docker images for repeatable agent automation.**

Run the official [OpenAI Codex CLI](https://github.com/openai/codex)
without installing it on the host. This repository builds minimal multi-arch
Docker images from upstream Linux musl release assets, verifies the downloaded
package archive digest, retains its executors and runtime resources, and publishes
matching tags to GHCR for `linux/amd64` and
`linux/arm64`.

If this saves you from rebuilding Codex containers by hand,
[star the repo](https://github.com/icoretech/codex-docker) so other
agent-infra users can find it.

## Quick Start

Prerequisites: Docker, and an OpenAI/Codex auth method when running commands
that call the model.

Set the image version once:

```bash
# renovate: datasource=github-releases depName=openai/codex extractVersion=^rust-v(?<version>.+)$
CODEX_VERSION=0.178.0
```

Pull and run Codex:

```bash
docker pull ghcr.io/icoretech/codex-docker:${CODEX_VERSION}
docker run --rm -it ghcr.io/icoretech/codex-docker:${CODEX_VERSION} --help
```

Persist Codex config, auth, and logs across runs:

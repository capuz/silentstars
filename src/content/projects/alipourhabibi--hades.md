---
repo: "alipourhabibi/Hades"
name: "Hades"
description: "Open source Buf compatible schema registry."
readmeQualityOk: true
url: "https://github.com/alipourhabibi/Hades"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [67, 31]
topics: ["golang", "protocol-buffers", "shcema-registry", "buf", "cloud-native", "cloudnative", "kubernetes", "self-host", "selfhost"]
stars: 17
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-11-24T06:42:40Z"
lastCommitAt: "2026-12-07T12:20:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 61
maintainers: ["alipourhabibi", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a4d8c20b4c8258c4b192376838a4ae69c04f300c3c70287306b857717a017311/alipourhabibi/Hades"
---

# Hades

An open-source [Buf](https://github.com/bufbuild/buf)-compatible schema registry for managing and versioning Protocol Buffer definitions.

## Quickstart

**Run with no external dependencies (SQLite + local filesystem):**

```bash
go run ./cmd/hades serve --config config/dev.yaml
```

The default `config/dev.yaml` uses SQLite for metadata and local disk for git and artifacts. No Docker required.

**Run with Postgres:**

```bash
docker compose -f development/docker-compose-minimal.yaml up -d
make migrate-up
go run ./cmd/hades serve --config config/dev.yaml
```

See [DEVELOPMENT.md](https://github.com/alipourhabibi/Hades/blob/HEAD/DEVELOPMENT.md) for the full development guide.

## Storage tools

Storage backends are configurable and swappable:

| Layer | Default | Alternatives |
|---|---|---|
| Metadata | SQLite | PostgreSQL |
| Git | go-git (local) | Gitaly |
| Artifacts | Local disk | Gitaly / S3 / MinIO |
| Cache | In-memory | Redis |

## Using the Buf CLI

```bash
# Authenticate (writes to ~/.netrc)
buf registry login your.domain.com

# Push a module
buf push

# Resolve dependencies from your registry
buf dep update

# Generate code
buf generate
```

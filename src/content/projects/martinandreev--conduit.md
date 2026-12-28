---
repo: "MartinAndreev/conduit"
name: "conduit"
description: "Spec-driven orchestration for coding-agent teams: refine requirements into contracts, run isolated specialist agents in parallel, and review live diffs in a terminal TUI."
readmeQualityOk: true
url: "https://github.com/MartinAndreev/conduit"
homepage: "https://martinandreev.github.io/conduit/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
stars: 15
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-10T21:40:14Z"
lastCommitAt: "2026-12-28T13:35:05Z"
lastReleaseAt: "2026-07-15T06:51:18Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 70
undervaluedScore: 11
maintainers: ["MartinAndreev"]
openGraphImageUrl: "https://opengraph.githubassets.com/5384ccae5337a5d7a3b16c1d936a317896269bc8c6faf5ef14a74a5a14c3d4d0/MartinAndreev/conduit"
---

# Conduit — Go rewrite A

Fresh Go scaffold on `go-rewrite-a`, based on TypeScript baseline
`5d6615e8319b0d069503a38e14ae86f73fd3d1ea` (Conduit v0.7.0).
Git history is preserved. The old application, website, specifications, build
pipelines and runtime dependencies have been removed from this checkout.

This is not a working replacement for Conduit yet. The CLI exposes help/version
bootstrap behavior. Internal Codex/OpenCode harness adapters and local Turso
persistence are implemented and tested, but are not wired into a runnable
application workflow. Application orchestration and UI remain unimplemented.

## Development

Use Go 1.26 or newer with a current patch release.
See the [official downloads](https://go.dev/dl/).

```sh
go run ./cmd/conduit --help
go run ./cmd/conduit --version
go build -o bin/conduit ./cmd/conduit
go vet ./...
go test ./...
```

The module keeps the existing repository identity:
`github.com/MartinAndreev/conduit`. Introduce internal packages only when an
approved implementation slice needs them.

---
repo: "dakimura/guff"
name: "guff"
description: "A blazing-fast golangci-lint compatible Go linter"
readmeQualityOk: true
url: "https://github.com/dakimura/guff"
homepage: "https://github.com/dakimura/guff"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
topics: ["go", "golang", "golangci-lint", "linter", "rust", "sast", "static-analysis"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 6
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2026-11-26T01:02:14Z"
lastCommitAt: "2026-12-22T08:53:26Z"
lastReleaseAt: "2026-12-21T03:15:20Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 68
maintainers: ["dakimura"]
openGraphImageUrl: "https://opengraph.githubassets.com/8c4c0217819d29c0fe7a79f016ee87b218f207d6dfba5ea5c5c81089d401d7cd/dakimura/guff"
---

# guff

  Run your Go linters in seconds, not minutes.

  guff is GPL-3.0; running the CLI on your Go project does not make your application GPL. See the <a href="docs/LICENSE-FAQ.md">license FAQ</a>.

  ·
  ·
  ·

---

## Why guff?

`golangci-lint` is the standard Go linter aggregator — and it is excellent.

But as Go repositories grow, linting becomes one of the slowest parts of the development loop.

Every local change.  
Every pull request.  
Every AI coding agent iteration.

Waiting matters.

**guff makes Go linting fast again.**

```
golangci-lint: 280s
guff:            20s

Same repository.
Same config.
97 linters at full parity; 17 partial.
```

---

## 🚀 Performance

Real-world open-source repositories with their existing `golangci-lint v2` configurations:

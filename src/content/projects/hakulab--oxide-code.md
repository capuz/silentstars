---
repo: "hakulab/oxide-code"
name: "oxide-code"
description: "Minimal Rust coding agent harness with external plugins and multi-wire LLM providers."
readmeQualityOk: true
url: "https://github.com/hakulab/oxide-code"
homepage: "https://ox.hakula.xyz"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["ai-agents", "cli", "rust", "coding-agent"]
stars: 5
forks: 0
openIssues: 19
closedIssues: 419
watchers: 0
contributors: 1
recentReleases: 8
createdAt: "2026-04-01T07:42:21Z"
lastCommitAt: "2026-12-27T18:28:16Z"
lastReleaseAt: "2026-11-02T03:51:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 99
undervaluedScore: 78
maintainers: ["hakula139", "renovate[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1198193535/4af93418-a1eb-450f-bef9-3eb47f1985ce"
---

# <img src="https://raw.githubusercontent.com/hakulab/oxide-code/HEAD/docs/assets/icon.svg" alt="oxide-code icon" width="48" height="48" align="absmiddle" /> oxide-code

Minimal Rust core, radically customizable. Everything-as-a-plugin coding agent harness (`ox`) with direct control over models, gateways, configuration, and extensions.

> **Note**
>
> `oxide-code` v0.2.0 is a clean-slate rewrite. The archived v0.1 codebase lives at [hakulattic/oxide-code-v0.1].

## Highlights

- **Minimal Rust Core**

  - Small, TUI-free Rust core (`ox-core`) with local SQLite session persistence, zero telemetry, and a workspace trust gate (see [Architecture] and [Architectural Principles]).
  - Lightweight native footprint: ~21 MiB stripped binary, <10 ms median startup, ~15 MiB idle TUI memory, and ~0.13 ms frame draws (<1% of a 60 FPS budget) (see [Performance]).

- **Everything-as-a-Plugin**

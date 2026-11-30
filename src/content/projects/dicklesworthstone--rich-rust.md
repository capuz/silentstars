---
repo: "Dicklesworthstone/rich_rust"
name: "rich_rust"
description: "Beautiful terminal output for Rust inspired by Python's Rich: tables, panels, syntax highlighting, progress bars, and full-color rendering"
readmeQualityOk: true
url: "https://github.com/Dicklesworthstone/rich_rust"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["cli", "developer-tools", "rust", "terminal", "tui"]
stars: 92
forks: 4
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2026-01-18T04:50:00Z"
lastCommitAt: "2026-11-30T19:31:42Z"
lastReleaseAt: "2026-11-21T22:24:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 75
undervaluedScore: 39
maintainers: ["Dicklesworthstone"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1136654529/037aed1b-6177-48f7-b127-53891a7eeca1"
---

# rich_rust

Beautiful terminal output for Rust, inspired by Python's Rich.

```bash
cargo add rich_rust
```

---

## Run the Demo

See rich_rust in action with the **Nebula Deploy** demo — a complete showcase of terminal UI capabilities wrapped in a fictional deployment narrative.

```bash
# Full demo with all features (recommended)
cargo run --bin demo_showcase --features showcase

# Quick mode for faster run
cargo run --bin demo_showcase --features showcase -- --quick

# CI-safe mode (non-blocking, deterministic output)
cargo run --bin demo_showcase --features showcase -- --quick --no-live --no-interactive

# List available scenes
cargo run --bin demo_showcase --features showcase -- --list-scenes

# Run a specific scene
cargo run --bin demo_showcase --features showcase -- --scene hero
```

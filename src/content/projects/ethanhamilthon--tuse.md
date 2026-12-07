---
repo: "ethanhamilthon/tuse"
name: "tuse"
description: "Unbloated AI Harness"
readmeQualityOk: true
url: "https://github.com/ethanhamilthon/tuse"
homepage: "https://ethanhamilthon.github.io/tuse/"
language: "Go"
languages: ["Go"]
languagePcts: [99]
stars: 42
forks: 3
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-19T01:45:40Z"
lastCommitAt: "2026-12-07T10:36:10Z"
lastReleaseAt: "2026-11-20T07:57:34Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 80
undervaluedScore: 34
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/d674948b46692784ea1851753dc74df154806ada6e7b2e96b4244a63d5bda233/ethanhamilthon/tuse"
discussionCount: 2
---

# Tuse — Unbloated AI Harness

AI agents tend to come in two flavors. Some, like Hermes, Omp, Claude Code, and OpenCode, come with more than you need. Others, like Pi and DSH, leave you to assemble your own agent. You either work by someone else's rules or maintain a codebase of your own.

Tuse takes a third approach: a lightweight agent you can adapt to your workflow with a single TOML file. There's no built-in system prompt. Add your own instructions when you need them, or keep project-specific guidance in `AGENTS.md`.

## Quickstart

1. Choose a provider. Use any API endpoint directly or through a local proxy.
2. Install the latest GitHub release on macOS or Linux (arm64 or amd64). No Go toolchain is required:

   ```sh
   curl -fsSL https://github.com/ethanhamilthon/tuse/releases/latest/download/install.sh | sh
   ```

   To install a specific release, replace `| sh` with `| sh -s -- ethanhamilthon/tuse v0.19.0`, substituting the desired tag. The installer verifies the binary’s SHA-256 checksum before replacing `~/.local/bin/tuse`. Set `TUSE_INSTALL_DIR` to choose another directory.

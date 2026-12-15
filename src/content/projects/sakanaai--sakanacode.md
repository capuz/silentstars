---
repo: "SakanaAI/SakanaCode"
name: "SakanaCode"
description: "Sakana Code: An open-source, extensible coding agent from Sakana AI. It includes Sakana Code CLI, a frontend-agnostic Rust core, and plugin SDKs."
readmeQualityOk: true
url: "https://github.com/SakanaAI/SakanaCode"
homepage: "https://sakana.ai/code"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["ai-agents", "artifical-intelligence", "cli", "developer-tools", "devtools", "rust", "tui", "coding-agents"]
stars: 61
forks: 7
openIssues: 6
closedIssues: 0
watchers: 2
contributors: 9
recentReleases: 0
createdAt: "2026-12-10T03:59:47Z"
lastCommitAt: "2026-12-15T09:56:45Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 66
undervaluedScore: 9
maintainers: ["yotarok", "fsmiamoto", "jinhyunchun"]
openGraphImageUrl: "https://opengraph.githubassets.com/3b7de19ef6e101ab07c5e88fc213933c3da1b4a7b7a829ad49d91f407da0534e/SakanaAI/SakanaCode"
---

# Sakana Code

An open-source coding agent built for extensibility. This repository contains 
the `sakana` CLI and the `sakanacode-core` Rust library.

## Install

### CLI from official releases (macOS, Linux)

```sh
curl -fsSL https://dl.code.sakana.ai/cli/install.sh | sh
```

(This installer requires `curl`, `tar`, `gzip`, `mktemp` and `sha256sum` (or 
`shasum`) to be installed.)

Then sign in and start a session:

```sh
sakana login
sakana
```

On a headless or SSH host, `sakana login --manual` accepts a pasted API key;
setting `SAKANA_API_KEY` skips the login step entirely.

The installer places `sakana` in `~/.local/bin` and adds that directory to
your shell's PATH. The installed CLI keeps itself up to date; see
[Updates](https://github.com/SakanaAI/SakanaCode/blob/HEAD/cli/README.md#updates). `sakana doctor` reports whether this machine
can enforce the sandbox (on Linux, Landlock on kernel 6.2+; bubblewrap is used
for extra protection when available).

### CLI from crates.io

```sh
cargo install sakanacode
```

### Build CLI from source

See [cli/README.md](https://github.com/SakanaAI/SakanaCode/blob/HEAD/cli/README.md).

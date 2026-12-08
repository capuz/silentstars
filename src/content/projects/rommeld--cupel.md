---
repo: "rommeld/cupel"
name: "cupel"
description: "Lean coding harness written in Rust, focused on fast local workflows, deterministic tooling, and efficient code retrieval."
readmeQualityOk: true
url: "https://github.com/rommeld/cupel"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["coding", "coding-agent", "rust", "rust-lang", "agent", "agentic-ai", "acp"]
stars: 5
forks: 2
openIssues: 0
closedIssues: 93
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-05-28T14:05:07Z"
lastCommitAt: "2026-12-08T17:58:19Z"
lastReleaseAt: "2026-07-11T22:44:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 64
maintainers: ["rommeld", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d99ecb6f561f721f81266a63913e7c5ae27e7358ed3b0897e268e8fc33634483/rommeld/cupel"
---

# cupel

`cupel` is a coding agent written in Rust. It works with multiple model providers. It reads and
searches files, applies patches, and runs shell commands. It can rank files that match a search.
It runs independent tool calls in parallel.

## Getting started

Install `cupel` and `cupel-acp` on macOS or Linux:

```sh
curl -fsSL https://raw.githubusercontent.com/rommeld/cupel/main/install.sh | sh
```

The installer puts both commands in `~/.cupel/bin` by default. Add that directory to your `PATH`.
Set `CUPEL_HOME` to change Cupel's home directory or `CUPEL_INSTALL_DIR` to change only where the
installer puts the commands.

If you used the installer, run `/update` in the terminal interface to update and restart `cupel`.
Run the installer again to update both binaries. To skip the startup update check, set
`"checkForUpdates": false` in your home settings.

### From source

To build and install both commands, use a recent stable Rust toolchain:

```sh
git clone https://github.com/rommeld/cupel.git
cd cupel
cargo install --locked --path crates/cupel-tui
cargo install --locked --path crates/cupel-acp
```

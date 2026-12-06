---
repo: "prooflinedev/cli"
name: "cli"
description: "Request pull request reviews, inspect findings, and verify fixes from the command line with Proofline."
readmeQualityOk: true
url: "https://github.com/prooflinedev/cli"
homepage: "https://proofline.sh/docs/coding-agents/#install-the-cli-separately"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["cli", "code-review", "developer-tools", "proofline", "rust"]
stars: 23
forks: 96
openIssues: 22
closedIssues: 0
watchers: 0
contributors: 9
recentReleases: 10
createdAt: "2026-10-15T13:50:31Z"
lastCommitAt: "2026-12-06T12:25:09Z"
lastReleaseAt: "2026-11-13T08:59:00Z"
status: "newborn"
tags: ["hidden_gem", "release_machine", "fork_magnet"]
healthScore: 67
undervaluedScore: 53
maintainers: ["github-actions[bot]", "mohsen1", "khanzzirfan"]
openGraphImageUrl: "https://opengraph.githubassets.com/7fd2412f6a984be4d9dd4789b52fe477983bc27c6e9ca79ef9da794f58095841/prooflinedev/cli"
---

# Proofline CLI

The command-line client for the [Proofline review API](https://proofline.sh/docs/). See the [CLI documentation](https://proofline.sh/docs/cli/) for commands.

This repository is the published distribution of the Proofline CLI. `openapi.public.json` is the generated public API contract pinned for this revision. During the build, `build.rs` generates request URLs for the operations it declares. [Open an issue](https://github.com/prooflinedev/cli/issues) for changes to `openapi.public.json`, generated code, or workflows. Pull requests are welcome for the hand-written installer in `install.sh`, commands in `src/`, release scripts in `scripts/`, and tests in `tests/`.

## Installation and setup

On Linux and macOS, install the CLI and start setup from your coding agent's shell:

```sh
curl -fsSL https://proofline.sh/cli | sh
proofline init
```

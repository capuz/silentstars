---
repo: "editor-code-assistant/eca-cli"
name: "eca-cli"
description: "Editor Code Assistant (ECA) integration for terminals"
readmeQualityOk: true
url: "https://github.com/editor-code-assistant/eca-cli"
language: "Clojure"
languages: ["Clojure"]
languagePcts: [99]
stars: 8
forks: 0
openIssues: 11
closedIssues: 10
watchers: 0
contributors: 7
recentReleases: 10
createdAt: "2026-04-30T15:29:52Z"
lastCommitAt: "2026-12-16T16:43:26Z"
lastReleaseAt: "2026-10-28T15:24:39Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 77
undervaluedScore: 41
maintainers: ["ericdallo", "ssjoleary"]
openGraphImageUrl: "https://opengraph.githubassets.com/bc8c5a1a56e7755b56ba3aad6808e820eff59404800e96f1e08cbe4a6aa2df0b/editor-code-assistant/eca-cli"
---

# ECA CLI

ECA (Editor Code Assistant) CLI is an AI-powered pair-programming client for your terminal, no editor required.
It connects to an external `eca` server process to provide interactive chat, tool calls with live diffs, context management and more, all keyboard-driven.

For more details about ECA, features and configuration, check [ECA server](https://github.com/editor-code-assistant/eca).

This CLI will auto download `eca` and manage the process.

## Requirements

- Linux or macOS, on x86_64 or arm64

## Installation

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/editor-code-assistant/eca-cli/main/install)
```

This installs a single self-contained `eca-cli` binary, no Babashka or JVM needed, in `~/.local/bin` (`/usr/local/bin` as root); pass `--dir <dir>` to pick another place. Run it again to update.

Binaries are also on the [releases page](https://github.com/editor-code-assistant/eca-cli/releases), along with `eca-cli.jar`, which runs on any other platform with [Babashka](https://babashka.org/): `bb eca-cli.jar`.

## Quickstart

```bash
cd your-project
eca-cli
```

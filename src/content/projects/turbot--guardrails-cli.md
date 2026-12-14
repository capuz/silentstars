---
repo: "turbot/guardrails-cli"
name: "guardrails-cli"
description: "Turbot Guardrails Command Line Interface (CLI)"
readmeQualityOk: true
url: "https://github.com/turbot/guardrails-cli"
homepage: "https://turbot.com/guardrails/docs/reference/cli"
language: "Shell"
languages: ["Shell"]
languagePcts: [85]
topics: ["cli", "turbot", "turbot-guardrails", "hacktoberfest"]
stars: 5
forks: 1
openIssues: 1
closedIssues: 12
watchers: 8
contributors: 12
recentReleases: 0
createdAt: "2019-07-10T11:55:35Z"
lastCommitAt: "2026-12-14T19:32:51Z"
lastReleaseAt: "2020-02-04T11:13:12Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 88
undervaluedScore: 44
maintainers: ["cbruno10"]
openGraphImageUrl: "https://opengraph.githubassets.com/42dec3701db99532173506e08be3d656f05a780b82802cd53a5a8117411cad2f/turbot/guardrails-cli"
---

# Turbot Guardrails CLI

Command line tooling for Turbot Guardrails - used by developers to write scripts and
create mods.

## Documentation

* `turbot --help`
* [CLI in 7 minutes](https://turbot.com/guardrails/docs/7-minute-labs/cli)
* [Command Reference](https://turbot.com/guardrails/docs/reference/cli/commands)
* [Release Notes](https://turbot.com/guardrails/changelog?tag=cli)

## Installation

### Homebrew (macOS & Linux)

```bash
brew install turbot/tap/guardrails-cli
```

### Install Script (macOS & Linux)

```bash
curl -fsSL https://raw.githubusercontent.com/turbot/guardrails-cli/master/install.sh | sh
```

Options:
```bash
# Install to a custom directory
curl -fsSL https://raw.githubusercontent.com/turbot/guardrails-cli/master/install.sh | sh -s -- -b ~/.local/bin

# Install a specific version
curl -fsSL https://raw.githubusercontent.com/turbot/guardrails-cli/master/install.sh | sh -s -- v1.32.0
```

### Manual Download

Download the latest release from the [Releases page](https://github.com/turbot/guardrails-cli/releases) and extract to a directory in your PATH.

### Verify Installation

```bash
turbot --version
```

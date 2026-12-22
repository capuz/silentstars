---
repo: "steipete/ordercli"
name: "ordercli"
description: "CLI for Foodora and Deliveroo"
readmeQualityOk: true
url: "https://github.com/steipete/ordercli"
homepage: "https://ordercli.sh"
language: "Go"
languages: ["Go"]
languagePcts: [93]
topics: ["cli", "foodora", "deliveroo"]
stars: 89
forks: 17
openIssues: 0
closedIssues: 4
watchers: 2
contributors: 4
recentReleases: 4
createdAt: "2025-12-19T21:00:43Z"
lastCommitAt: "2026-12-22T20:11:43Z"
lastReleaseAt: "2026-12-21T17:53:11Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 91
undervaluedScore: 41
maintainers: ["steipete", "github-actions[bot]", "SebTardif"]
openGraphImageUrl: "https://opengraph.githubassets.com/e1c1b1d4dbf6a48c6ec8e10ba876f38c1c6c193c65971b290cefeeb69315bb45/steipete/ordercli"
---

# ordercli

View food orders in the terminal. Foodora supports history, tracking and reordering. The Deliveroo integration reads history and active orders. Glovo also supports cart and profile details.

Config lives in your OS config dir by default; override for testing:

```sh
./ordercli --config /tmp/ordercli.json foodora config show
```

Omit optional selectors to use their defaults. A blank or missing flag value fails before loading config or contacting a provider. For instance, `--address-id "$address"` with an empty variable stops a reorder. Use `--flag=value` for values beginning with `--`. Page sizes and limits must be positive, and offsets must be nonnegative.

## Install

```sh
brew install steipete/tap/ordercli
ordercli --version
```

Prebuilt archives for macOS, Linux, and Windows are available on the [GitHub releases page](https://github.com/steipete/ordercli/releases). The macOS binaries require macOS 13 or newer. Starting with v0.2.1, macOS binaries are Developer ID signed and notarized by Apple, so direct downloads pass Gatekeeper.

## Build

Requires Go 1.27 or newer.

---
repo: "steipete/eightctl"
name: "eightctl"
description: "Eight Sleep cli to fetch data and control your pods."
readmeQualityOk: true
url: "https://github.com/steipete/eightctl"
homepage: "https://eightctl.sh"
language: "Go"
languages: ["Go"]
languagePcts: [95]
topics: ["cli", "eightsleep"]
stars: 109
forks: 32
openIssues: 0
closedIssues: 15
watchers: 2
contributors: 8
recentReleases: 2
createdAt: "2025-12-05T09:14:07Z"
lastCommitAt: "2026-12-21T11:06:06Z"
lastReleaseAt: "2026-10-01T17:53:52Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 96
undervaluedScore: 42
maintainers: ["steipete", "github-actions[bot]", "omarshahine"]
openGraphImageUrl: "https://opengraph.githubassets.com/a508adb6af220357a77c82d874164f57d752060791edb73ea21d75a5e017321d/steipete/eightctl"
---

# eightctl

`eightctl` is an unofficial CLI for controlling Eight Sleep Pods and exporting sleep data.

> **Important**
>
> Eight Sleep does not publish a stable public API. `eightctl` uses the company's cloud endpoints, so provider changes and rate limits can interrupt commands; it does not provide local or Bluetooth control.

## Install

With [Homebrew](https://brew.sh/):

```sh
brew install steipete/tap/eightctl
```

Prebuilt archives for macOS, Linux, and Windows on amd64 and arm64 are available from the [latest GitHub release](https://github.com/steipete/eightctl/releases/latest).

Prebuilt macOS binaries require macOS 13 Ventura or later, matching the Go 1.27 toolchain's supported minimum. The release pipeline checks every macOS binary's deployment target with `otool` before signing and notarization.

Check the installed version with `eightctl --version` or `eightctl version`.

To build and install from source, use Go 1.26.7 or newer:

```sh
go install github.com/steipete/eightctl/cmd/eightctl@latest
```

## Quick start

Set your Eight Sleep account credentials, then inspect and control the pod:

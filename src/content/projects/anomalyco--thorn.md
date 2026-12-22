---
repo: "anomalyco/thorn"
name: "thorn"
description: "a package manager and build system with JavaScript recipes, written in Blood"
readmeQualityOk: true
url: "https://github.com/anomalyco/thorn"
language: "Shell"
languages: ["Shell", "C"]
languagePcts: [64, 22]
stars: 95
forks: 1
openIssues: 1
closedIssues: 2
watchers: 1
contributors: 8
recentReleases: 10
createdAt: "2026-12-15T03:20:27Z"
lastCommitAt: "2026-12-22T20:07:50Z"
lastReleaseAt: "2026-12-17T01:12:19Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 83
undervaluedScore: 34
maintainers: ["thdxr"]
openGraphImageUrl: "https://opengraph.githubassets.com/5f57512c91b602f75a40c6e583ae3e7e1bbd19da02ceb69f6d20adcfa9f6e338/anomalyco/thorn"
---

# thorn

Thorn installs command-line tools for Linux x86-64 and Apple Silicon (macOS 26+) from JavaScript recipes. Each version lives in its own immutable directory. Try a tool without adding it to your PATH, or install it for your user.

You can also [embed Thorn in a Blood application](https://github.com/anomalyco/thorn/blob/HEAD/LIBRARY.md). The CLI uses the same typed package API.

## Install

```sh
brew install anomalyco/tap/thorn
```

On Linux x64 you can also run `npm install -g @anomaly/thorn`.

Or use the direct installer. It checks the executable against the SHA-256 published with it, installs under `~/.local/share/thorn-cli` and adds a link in `~/.local/bin`.

```sh
curl -fsSL https://github.com/anomalyco/thorn/releases/latest/download/install.sh -o install-thorn.sh
bash install-thorn.sh
export PATH="$HOME/.local/bin:$PATH"
thorn --version
```

See [the dogfood guide](https://github.com/anomalyco/thorn/blob/HEAD/DOGFOOD.md) for a first install, suggested packages and how to report problems. For native builds on a Mac, see [MACOS.md](https://github.com/anomalyco/thorn/blob/HEAD/MACOS.md).

---
repo: "tukijs/tuki"
name: "tuki"
description: "An embeddable JavaScript and TypeScript runtime powered by @LadybirdBrowser's LibJS engine."
readmeQualityOk: true
url: "https://github.com/tukijs/tuki"
homepage: "http://tuki.js.org/"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [49, 48]
topics: ["javascript", "js", "libjs", "linux", "macos", "runtime", "ts", "typescript", "windows"]
stars: 9
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 2
createdAt: "2026-12-10T05:07:47Z"
lastCommitAt: "2026-12-15T17:04:28Z"
lastReleaseAt: "2026-12-15T16:41:16Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 90
undervaluedScore: 54
maintainers: ["twlite", "novanish"]
openGraphImageUrl: "https://opengraph.githubassets.com/07640c7414293ca83a2cf6b1cc872cbe111533431d9f4f8b553b1df91e77bf9e/tukijs/tuki"
fundingLinks: ["PATREON:https://patreon.com/twlite", "CUSTOM:https://buymemomo.com/twilight"]
---

# Tuki

Tuki is a JavaScript and TypeScript runtime built in Rust with [LibJS](https://github.com/LadybirdBrowser/ladybird), the JavaScript engine developed by Ladybird, and Tokio. It runs scripts and servers from the command line and can be embedded in Rust applications.

[Documentation](https://tuki.js.org/docs) · [Compatibility](https://tuki.js.org/compatibility) · [Releases](https://github.com/tukijs/tuki/releases)

> **Warning**
>
> Tuki is experimental. Node.js and Web API compatibility is incomplete. Do not use it for production workloads or to execute untrusted code.

## Installation

macOS and Linux:

```sh
curl -fsSL https://tuki.js.org/install.sh | sh
```

Windows (PowerShell):

```powershell
irm https://tuki.js.org/install.ps1 | iex
```

Prebuilt binaries are also available on [GitHub Releases](https://github.com/tukijs/tuki/releases). The installers verify the release checksums and executable version before installation.

```sh
tuki --version
tuki upgrade
```

To run Tuki with Docker:

```sh
docker run --rm ghcr.io/tukijs/tuki:latest --version
```

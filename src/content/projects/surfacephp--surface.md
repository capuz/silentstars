---
repo: "SurfacePHP/surface"
name: "surface"
description: "Framework-agnostic PHP SDK for desktop and mobile apps. Build native screens, package web apps or combine both."
readmeQualityOk: true
url: "https://github.com/SurfacePHP/surface"
homepage: "https://surfacephp.com"
language: "PHP"
languages: ["PHP", "Rust"]
languagePcts: [43, 35]
stars: 124
forks: 5
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 1
recentReleases: 7
createdAt: "2026-12-07T03:36:04Z"
lastCommitAt: "2026-12-20T09:38:18Z"
lastReleaseAt: "2026-12-16T10:08:49Z"
status: "newborn"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 90
undervaluedScore: 33
maintainers: ["ihxnnxs"]
openGraphImageUrl: "https://opengraph.githubassets.com/2fbdf1025ac2e1a5da6a887f41b5d11546a7d1b71f12d4405d562201db25225e/SurfacePHP/surface"
fundingLinks: ["OPEN_COLLECTIVE:https://opencollective.com/surfacephp"]
---

## Installation

Choose one installation method:

**curl** (Bash on Linux or macOS, Git Bash on Windows)

```sh
curl -fsSL https://surfacephp.com/install | bash
```

**Composer** (PHP 8.4.1+ and Bash)

```sh
composer global require surfacephp/surface
```

On Windows, open a new terminal. Run `surface --version` to verify the
installation. See the [installation guide](https://surfacephp.com/wiki/Getting-Started#install-the-cli).

## Surface Studio

Studio is available in the [0.6.0 beta](https://github.com/SurfacePHP/surface/releases/tag/v0.6.0-beta.1).
The standard installer still installs 0.5.0. See the [Studio repository](https://github.com/SurfacePHP/studio)
for source code and [Linux packages](https://github.com/SurfacePHP/surface/blob/HEAD/platform/linux/sdk/README.md) for installation options.

Run `surface studio` to open the local dashboard at `http://127.0.0.1:8731/`.
Studio comes with the desktop SDK and works offline. Use `--no-open` to
skip browser launch. Stop Studio before running `surface upgrade` to update
both together. `surface upgrade --rollback` restores the previous SDK and Studio.

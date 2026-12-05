---
repo: "ironpark/gvx-desktop"
name: "gvx-desktop"
description: "Container Without VM. Docker Desktop Alternative"
readmeQualityOk: true
url: "https://github.com/ironpark/gvx-desktop"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["docker", "docker-compose", "gvisor", "gvx"]
stars: 7
forks: 2
openIssues: 0
closedIssues: 6
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-16T06:11:52Z"
lastCommitAt: "2026-12-05T12:30:16Z"
lastReleaseAt: "2026-11-24T10:14:18Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 100
undervaluedScore: 66
maintainers: ["ironpark", "DPS0340"]
openGraphImageUrl: "https://opengraph.githubassets.com/41951b6b920fb8adc637fd7e945e1e4c41697d77929987ca1ec32b1c41524a65/ironpark/gvx-desktop"
fundingLinks: ["GITHUB:https://github.com/ironpark"]
---

GVX Desktop runs Linux containers as unprivileged [gvx](https://github.com/gfire-sigs/gvx) sandboxes without a separate Linux VM, a background daemon, or root privileges. Use it to manage sandboxes, images, volumes, snapshots, Docker containers, and Kubernetes clusters from a native desktop interface built with [ggui](https://github.com/ironpark/ggui).

## Install

### macOS

On an Apple silicon Mac running macOS 13 or later, install with [Homebrew](https://brew.sh):

```sh
brew install --cask ironpark/tap/gvx-desktop
```

To update, run `brew update` first. Homebrew refreshes its copy of a third-party tap only once every `HOMEBREW_AUTO_UPDATE_SECS` (24 hours by default), so `brew upgrade` alone may not see a new release yet. The cask quits the running app before it replaces it, and Homebrew opens the new version afterwards. An upgrade from 0.9.0 or earlier leaves the old version running, because Homebrew follows the cask that was installed: quit it from the tray menu and open the app again.

```sh
brew update
brew upgrade --cask ironpark/tap/gvx-desktop
```

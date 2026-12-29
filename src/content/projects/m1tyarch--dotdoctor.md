---
repo: "m1tyarch/DotDoctor"
name: "DotDoctor"
description: "A lightweight CLI tool for Arch Linux system diagnostics, updates, and maintenance"
readmeQualityOk: true
url: "https://github.com/m1tyarch/DotDoctor"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["cli-app", "cli-tool", "linux", "linux-arch", "python"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 3
createdAt: "2026-07-09T16:51:14Z"
lastCommitAt: "2026-12-29T10:28:22Z"
lastReleaseAt: "2026-12-19T17:22:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 54
maintainers: ["m1tyarch"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1295558284/934678f7-30e3-443b-91ea-6b8107a87912"
discussionCount: 0
---

# DotDoctor

CLI tool for Arch Linux and CachyOS diagnostics, system upgrades, and maintenance.

Arch Linux / CachyOS · Python 3.11+ · MIT · [Reference](https://github.com/m1tyarch/DotDoctor/blob/HEAD/docs/reference.md) · [Releases](https://github.com/m1tyarch/DotDoctor/releases)

https://github.com/user-attachments/assets/95b6e91f-29d0-471b-8d28-54b76437d8cc

## Install

Requires an Arch-based Linux distribution with `pacman`, `systemd`, and Python 3.11+.
Without `pacman`, DotDoctor says so in one line and exits with 3.

### Arch package (recommended)

Installs `/usr/bin/dotdoctor`, Bash/Zsh/Fish completions, and tracks dependencies via `pacman` (see [packaging/aur/README.md](https://github.com/m1tyarch/DotDoctor/blob/HEAD/packaging/aur/README.md)):

```bash
git clone https://github.com/m1tyarch/DotDoctor.git
cd DotDoctor/packaging/aur/dotdoctor-git
makepkg -si
```

### Isolated install (`pipx`)

```bash
pipx install git+https://github.com/m1tyarch/DotDoctor.git
```

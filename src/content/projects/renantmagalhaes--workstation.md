---
repo: "renantmagalhaes/workstation"
name: "workstation"
description: "My desktop config"
readmeQualityOk: true
url: "https://github.com/renantmagalhaes/workstation"
language: "QML"
languages: ["QML", "Shell"]
languagePcts: [39, 21]
topics: ["dotfiles", "linux", "setup", "workflow", "wsl2", "debian", "mangowm", "opensuse", "opensuse-tumbleweed"]
stars: 9
forks: 5
openIssues: 0
closedIssues: 1
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2017-12-02T22:08:54Z"
lastCommitAt: "2026-12-27T15:25:41Z"
lastReleaseAt: "2026-01-10T14:03:49Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "fork_magnet"]
healthScore: 99
undervaluedScore: 79
maintainers: ["renantmagalhaes"]
openGraphImageUrl: "https://opengraph.githubassets.com/ebb1ef20bc013990f9858e6b198488587e1de0b7ff77808140c413bb8e794813/renantmagalhaes/workstation"
---

# workstation

`My full desktop environment.`

This is not a typical dotfiles repo: it is my whole workflow (OS setup, window manager, shell, editor, tooling) in one place, kept public in case it is useful to others.

## Supported systems

| System                  | Desktop              | Profile    |
| ----------------------- | -------------------- | ---------- |
| openSUSE Tumbleweed     | MangoWM + QuickShell | `desktop`  |
| Debian 13               | MangoWM + QuickShell | `desktop`  |
| WSL (Debian / openSUSE) | none (CLI only)      | `wsl`      |
| macOS                   | none                 | `macos`    |

## Install

```bash
git clone https://github.com/renantmagalhaes/workstation.git ~/GIT-REPOS/workstation
cd ~/GIT-REPOS/workstation
./install.sh
```

Option 1 detects the system and runs its profile. Everything else can be run on its own:

```bash
./install.sh --list            # profiles and modules, with a one-line description each
./install.sh mangowm           # one module
./install.sh tmux zsh kitty    # several, in order
./install.sh desktop           # a whole profile
```

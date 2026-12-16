---
repo: "gAmUssA/dotfiles"
name: "dotfiles"
description: "My command line utilities configs"
readmeQualityOk: true
url: "https://github.com/gAmUssA/dotfiles"
language: "Shell"
languages: ["Shell"]
languagePcts: [64]
stars: 25
forks: 5
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2014-12-30T17:50:17Z"
lastCommitAt: "2026-12-16T16:47:02Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 88
undervaluedScore: 57
maintainers: ["gAmUssA"]
openGraphImageUrl: "https://opengraph.githubassets.com/5d1ccebe5baae88f3edf21f8142cb8abd4902c667e72e83fef7ffca96fbc372f/gAmUssA/dotfiles"
---

# dotfiles

Configs for the Macs I actually use (DS9, Daystrom, and the laptop). macOS only.
This repo is public. A new machine is rebuilt from here, not copied with
Migration Assistant — the runbook is [SETUP-NEW-MACHINE.md](https://github.com/gAmUssA/dotfiles/blob/HEAD/SETUP-NEW-MACHINE.md).
Rules an agent has to follow while working in here are in [AGENTS.md](https://github.com/gAmUssA/dotfiles/blob/HEAD/AGENTS.md).

Three mechanisms, because three different things store state:

| What | How |
|---|---|
| Text configs (zsh, tmux, Rex, Ghostty, Claude, Karabiner, …) | symlinks from `linkall.sh` |
| GUI app plists (Bartender, PopClip, iStat, iTerm2, …) | `prefs-backup.sh` / `prefs-restore.sh` |
| macOS itself (Dock, Finder, keyboard, trackpad, …) | `macos-defaults.sh` |

`cfprefsd` rewrites files under `~/Library/Preferences` and replaces symlinks,
which is why the old Mackup setup died. App prefs are snapshots. Mackup is
not part of this machine anymore.

## Install

A fresh machine:

```bash
git clone https://github.com/gAmUssA/dotfiles ~/projects/dotfiles
cd ~/projects/dotfiles
brew bundle
./linkall.sh
```

Rex, the terminal multiplexer, is a manual download; see the runbook.

---
repo: "wireframe/dotfiles"
name: "dotfiles"
description: "my dot files"
readmeQualityOk: true
url: "https://github.com/wireframe/dotfiles"
language: "Emacs Lisp"
languages: ["Emacs Lisp", "Shell"]
languagePcts: [49, 30]
stars: 8
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2008-09-02T15:42:17Z"
lastCommitAt: "2026-12-29T17:04:02Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 84
undervaluedScore: 58
maintainers: ["wireframe"]
openGraphImageUrl: "https://opengraph.githubassets.com/23a73cc4f2648ca1b73298b41ca6bd19b70b9444da5fb5cd20f12f2120f31e7a/wireframe/dotfiles"
---

# Ryan's macOS dotfiles

Personal dotfiles managed by [Homesick](https://github.com/technicalpickles/homesick).

## What's here

- **Shell config**: zsh (primary) and bash (fallback) via `~/.profile.d/*.sh`
- **Git**: config, aliases, ignore rules, commit message template
- **Editors**: Emacs (doom), vim
- **Tools**: mise (version manager), 1Password CLI, gh, hunk, herdr, claude
- **Scripts**: custom utilities in `home/bin/`

## Structure

```
home/
├── .profile.d/          # shell snippets (loaded by .zshrc/.bash_profile)
├── .config/
│   ├── git/             # git config, ignore, message
│   ├── doom/            # emacs doom config
│   ├── mise/            # mise version manager
│   └── ...
├── .claude/
│   ├── CLAUDE.md        # claude code instructions
│   └── skills/          # custom skills
└── bin/                 # custom scripts
```

## Installation

```bash
gem install homesick
homesick clone wireframe/dotfiles  # or your fork
homesick symlink dotfiles
```

After symlink, reload your shell:

```bash
source ~/.zshrc
```

Then install Doom Emacs. It lives outside this repo; only the personal config in `~/.config/doom` is tracked:

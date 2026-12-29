---
repo: "radiosilence/dotfiles"
name: "dotfiles"
description: "dotfiles for zsh and other friends"
readmeQualityOk: true
url: "https://github.com/radiosilence/dotfiles"
language: "Shell"
languages: ["Shell"]
languagePcts: [98]
stars: 7
forks: 2
openIssues: 4
closedIssues: 9
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2011-12-23T15:18:38Z"
lastCommitAt: "2026-12-29T14:37:58Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 93
undervaluedScore: 74
maintainers: ["radiosilence"]
openGraphImageUrl: "https://opengraph.githubassets.com/680001b328cc169c86bf845f474541fd52e224d0b85e816b576d5bc9c0b67acf/radiosilence/dotfiles"
---

# dotfiles

zsh, mise, git, editor and Claude Code configuration for macOS and headless Linux.

## Setting up a machine

macOS:

```sh
curl -fsSL https://raw.githubusercontent.com/radiosilence/dotfiles/main/setup-macos | zsh
```

Ubuntu or Debian, headless:

```sh
curl -fsSL https://raw.githubusercontent.com/radiosilence/dotfiles/main/setup-linux | bash
```

Both stop for the steps that need a person, such as signing in to GitHub, then run `mise bootstrap`, which clones this repository to `~/.dotfiles` and applies what `config.d/mise` declares. Both can be run again.

Then choose the machine's roles in `config.d/mise/config.local.toml` and run `upd`.

The `ai` role installs the Antigravity CLI, which needs `agy login` once, or `agy login --no-browser` over SSH.

On Linux, `upd` never needs root: run `mise bootstrap` after declaring an apt package, and `mise run dotfiles:os-upgrade` to upgrade the system. Commits there are unsigned, because the signing key is in 1Password. To sign them, connect with `ssh -A` from a machine that has it and run:

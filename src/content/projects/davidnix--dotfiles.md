---
repo: "DavidNix/dotfiles"
name: "dotfiles"
description: "Personal dotfiles"
readmeQualityOk: true
url: "https://github.com/DavidNix/dotfiles"
language: "Shell"
languages: ["Shell", "Python", "JavaScript"]
languagePcts: [45, 21, 21]
stars: 11
forks: 2
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2015-12-23T17:01:37Z"
lastCommitAt: "2026-12-29T18:01:04Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 79
undervaluedScore: 65
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/0f872b38c07606820a00cb00bf7e79449a97a2cf62c7ceb3a20c7c912593848f/DavidNix/dotfiles"
---

# Dotfiles

My personal dotfiles repository.

I tried using chezmoi, but I did not like having to add files each time I made a change. Or remembering to use `chezmoi edit`.

I prefer symlinks so I can make a change and then push updates.

## Setup

On a new Apple Silicon Mac, install the Command Line Tools if prompted by macOS, then run `make bootstrap` from the checkout. For a work Mac use `make bootstrap GIT_EMAIL=you@work.com`. Bootstrap installs Homebrew, mise and jq as needed, trusts this checkout and runs `mise run --skip-tools setup` to defer tool installation until after Homebrew packages. Full setup is a one-time operation. It links files into your home, installs packages, configures Git and changes ownership and permissions under `/opt`. Open a new login shell afterward.

On a configured Mac, review the checkout and run `mise trust ./mise.toml` once if needed. Run `mise run relink-mise` from the permanent checkout to migrate the old tool-version symlink. The full `mise run relink` includes this step. The link at `~/.config/mise/conf.d/dotfiles.toml` shares the tools while leaving the main mise config alone. Task scripts stay in `mise-tasks/`.

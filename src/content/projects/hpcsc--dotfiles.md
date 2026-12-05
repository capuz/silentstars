---
repo: "hpcsc/dotfiles"
name: "dotfiles"
description: "my personal dotfiles"
readmeQualityOk: true
url: "https://github.com/hpcsc/dotfiles"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [36, 34]
stars: 5
forks: 0
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2017-09-09T15:10:30Z"
lastCommitAt: "2026-12-05T12:23:12Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 100
undervaluedScore: 79
maintainers: ["hpcsc"]
openGraphImageUrl: "https://opengraph.githubassets.com/3d2d6030bd1b386a860d7bb67639479d10cff6452622dd184cf6d1ba3c4d4dee/hpcsc/dotfiles"
---

# David Nguyen's dotfiles

## Tools

- `stow`: manage symlinks in both MacOS and Ubuntu
- `homebrew-bundle`: backup and restore brew packages (MacOS only)

## Folder Structure

- `/up.sh`: entry point to setting up a new machine. This script just setup log output and delegates actual installation to install.sh
- `/install.sh`: main installation script
- `/scripts`: contains scripts used during setting up a new machine. Scripts in this folder follows convention of prepending platform in front of script names.
  E.g. `macos-brew-bundle.sh` is only applicable to MacOS, `ubuntu-fasd.sh` is only applicable to Ubuntu and `common-stow.sh` is applicable to both MacOS and Ubuntu
- `/link`: contains settings to be stowed during stow step. These settings are also organized according to platforms.
- `/docs`: reference documentation for the tooling this repo carries
- `/tests`: contains the test suites.

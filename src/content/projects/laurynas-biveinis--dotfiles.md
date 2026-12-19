---
repo: "laurynas-biveinis/dotfiles"
name: "dotfiles"
description: "My dotfiles and scripts"
readmeQualityOk: true
url: "https://github.com/laurynas-biveinis/dotfiles"
language: "Emacs Lisp"
languages: ["Emacs Lisp"]
languagePcts: [93]
topics: ["dotfiles", "emacs", "macos", "emacs-lisp", "emacs-configuration", "linux", "bash", "mysql"]
stars: 18
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2018-10-04T09:41:46Z"
lastCommitAt: "2026-12-18T21:05:55Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 89
undervaluedScore: 58
maintainers: ["laurynas-biveinis"]
openGraphImageUrl: "https://opengraph.githubassets.com/e3e230442f6bb6d47c50a76bbe2afae7b8dd7637e99e6491c08faedca4a277f8/laurynas-biveinis/dotfiles"
---

# dotfiles

My dotfiles and scripts, and configuration. The shell part is specific for Zsh,
using [zinit](https://github.com/zdharma-continuum/zinit) &
[powerlevel10k](https://github.com/romkatv/powerlevel10k).

## Modularity

The files are managed by [GNU Stow](https://www.gnu.org/software/stow/), divided
by tool or functional area: Git, emacs, etc—see the top level-directories.
Different systems use different subsets of configuration, specified by some
files, as described in the [installation](#installation) section.

## Emacs

The biggest part of configuration is for Emacs 30 or newer. The
focus is on seamless integration between all the different packages, avoiding
surprises, and adding polish here and there. Of course, that is very much a work
in progress.

I have started splitting out logical units into standalone Elisp packages, where
it makes sense, to increase maintainability:

- [org-autotask](https://github.com/laurynas-biveinis/org-autotask/): Org agenda
  views, clocking, automation.

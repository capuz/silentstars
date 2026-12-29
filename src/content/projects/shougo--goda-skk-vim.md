---
repo: "Shougo/goda-skk.vim"
name: "goda-skk.vim"
description: "SKK implementation for Vim/Neovim by goda.vim"
readmeQualityOk: true
url: "https://github.com/Shougo/goda-skk.vim"
language: "Go"
languages: ["Go"]
languagePcts: [91]
topics: ["goda-cmp-source", "goda-vim", "skk"]
stars: 17
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-10-28T10:00:19Z"
lastCommitAt: "2026-12-29T12:11:45Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 46
maintainers: ["claude", "Shougo", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/cd70b8df87d36f866f57163822abe3f228af685fc96320e6c888cbe46a06b6ba/Shougo/goda-skk.vim"
---

# goda-skk.vim

SKK input method for Vim and Neovim, built on
[goda.vim](https://github.com/Shougo/goda.vim). The successor of
[skkeleton](https://github.com/vim-skk/skkeleton): the same way of typing,
with the input method written in Go and configured in Go — a small program
you own.

Conversion with okurigana, registering words, the user dictionary and
dictionary files, kakuteiUndo, insert mode, the command line and terminal jobs
work; the highlight of the pre-edit and the state popup
(skkeleton-henkan-highlight and skkeleton-state-popup) are built in, and
[goda-cmp.vim](https://github.com/Shougo/goda-cmp.vim) completes readings (the
sources `cmp/source/skk` and `cmp/source/skkokuri`, the ddc.vim sources of
skkeleton).

---
repo: "nfischer/dotfiles"
name: "dotfiles"
description: ":black_circle: You know the drill :white_circle:"
readmeQualityOk: true
url: "https://github.com/nfischer/dotfiles"
language: "Shell"
languages: ["Shell"]
languagePcts: [86]
topics: ["dotfiles"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 7
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2016-05-01T06:27:15Z"
lastCommitAt: "2026-12-12T18:57:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 96
undervaluedScore: 51
maintainers: ["nfischer"]
openGraphImageUrl: "https://opengraph.githubassets.com/d68ccbc4d7e2a4765f62b8da4a53e9d5bd3558f5dae91b2fb8680aec3765ef88/nfischer/dotfiles"
---

# Dotfiles

These are my dotfiles. There are many like them, but these ones are mine.

If you like this, check out my [vim
config](https://github.com/nfischer/vimfiles)!

Feel free to use what you like.

## Ptyxis terminal configuration

Theme: https://github.com/nfischer/one-gnome-terminal

Custom link configuration (if this text gets printed in the terminal, Ptyxis
will automatically linkify it):

| Service | Regex Pattern | Target URL |
| --- | --- | --- |
| Chromium bug tracker | `\bcrbug(?:\.com)?/(\d+)` | https://crbug.com/$1 |
| Chromium code review | `\bcrrev(?:\.com)?/c/(\d+)` | https://crrev.com/c/$1 |
| GitHub issues & PRs | `\b([a-zA-Z0-9-]+)/([a-zA-Z0-9._-]+)#(\d+)` | https://github.com/$1/$2/issues/$3 |

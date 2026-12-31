---
repo: "VorpalBlade/chezmoi_modify_manager"
name: "chezmoi_modify_manager"
description: "Tools for chezmoi to handle mixed settings and state"
readmeQualityOk: true
url: "https://github.com/VorpalBlade/chezmoi_modify_manager"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
topics: ["chezmoi", "dotfiles", "configuration", "linux", "chezmoi-template", "chezmoi-addon"]
stars: 98
forks: 7
openIssues: 11
closedIssues: 33
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2022-05-29T13:02:26Z"
lastCommitAt: "2026-12-31T11:27:53Z"
lastReleaseAt: "2026-05-04T22:32:41Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 70
undervaluedScore: 25
maintainers: ["VorpalBlade", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e483f5aea963fad213c965ebd4f8e7f6cf9784b952ec4040ffb1fd4d6234e909/VorpalBlade/chezmoi_modify_manager"
discussionCount: 2
---

# Modify script helper addon for chezmoi

[ [User Manual] ] [ [lib.rs] ] [ [crates.io] ] [ [AUR] ]

## News

* If you are upgrading across major releases see the [migration guides]

---

Addon for [chezmoi](https://www.chezmoi.io/) that deals with settings files that
contain a mix of settings and state. So far handling INI-style files are
supported.

A typical example of this is KDE settings files. These contain (apart from
settings) state like recently opened files and positions of windows and dialog
boxes. Other programs (such as PrusaSlicer) also do the same thing.

The program in this repository allows you to ignore certain sections of those
INI files when managing the configuration files with chezmoi.

## Documentation

See the [user manual] for the full documentation on how to use
`chezmoi_modify_manager`.

## Supported features

### Feature: Merging & filtering INI files

This is the main mode and reason for the existance of this tool.

`chezmoi_modify_manager` allows you to:

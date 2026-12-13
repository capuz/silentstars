---
repo: "BHFock/git-cl"
name: "git-cl"
description: "git-cl is a Git subcommand that adds changelist support. Assign working directory files to named changelists, then stage, commit, or branch by changelist."
readmeQualityOk: true
url: "https://github.com/BHFock/git-cl"
homepage: "https://pypi.org/project/git-changelists"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["git", "command-line", "git-extension", "git-workflow", "changelist"]
stars: 9
forks: 3
openIssues: 2
closedIssues: 8
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-07-13T17:17:31Z"
lastCommitAt: "2026-12-13T18:12:45Z"
lastReleaseAt: "2025-08-05T05:44:31Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 95
undervaluedScore: 79
maintainers: ["BHFock"]
openGraphImageUrl: "https://opengraph.githubassets.com/f91c42b50505aee96f8d5b1e5c060e2562367271614df59ffa33f0679333f560/BHFock/git-cl"
---

# git-cl

> A pre-staging layer for organising changes in Git

## Git Changelists

`git-cl` is a command-line tool that brings changelist support to Git, inspired by Subversion. It adds a pre-staging review layer that lets you organise modified files into named groups before staging or committing. Changelists can be stashed selectively and promoted to dedicated branches — enabling a late-binding branching workflow where the branch decision follows the code, not the other way around.

## Features

### Workflow  
- Pre-staging review: group changed files by intent before staging
- Track review progress before staging
- Organise multiple concerns on a single branch 
- Stage and commit changes by intent  
- Stash changelists and resume work later  
- Late-binding branching: promote a changelist to a dedicated branch

*Scope: operates at file level — patch-level editing is left to other Git tools.*

### Technical  
- Local-only metadata (`.git/cl.json`, `.git/cl-stashes.json`)
- Simple CLI: `git cl <command>`  

## Demo 

## Quick Start

### Install via pipx

```
pipx install git-changelists
```

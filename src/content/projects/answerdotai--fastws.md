---
repo: "AnswerDotAI/fastws"
name: "fastws"
description: "Fast workspace tools for multi-repo management"
readmeQualityOk: true
url: "https://github.com/AnswerDotAI/fastws"
homepage: "https://answerdotai.github.io/fastws/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 10
forks: 2
openIssues: 0
closedIssues: 56
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-01-27T05:18:55Z"
lastCommitAt: "2026-12-21T19:48:31Z"
lastReleaseAt: "2026-08-09T05:28:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 73
maintainers: ["jph00", "ncoop57"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1143033703/81666a4c-a964-432a-8d69-199076ae1b08"
---

# fastws

fastws manages independent Git repositories as one development workspace. Python projects share a uv environment with editable installs, so changes in one checkout are available to the projects that depend on it. Local Rust crates receive Cargo dependency overrides for the same purpose.

The workspace keeps a shared team baseline in `repos.txt` and personal additions in `repos-local.txt`. Each project retains its own Git history, branches, and release process. fastws provides commands to clone and sync the workspace, inspect changes across repos, build local distributions, and find unreleased changes along dependency chains.

## Install

```bash
pip install fastws-cli
```

## Setup

With uv, Git, and GitHub SSH access configured, bootstrap the public Answer.AI workspace in a new directory:

```bash
uvx --from 'fastws-cli>=0.0.45' ws-setup AnswerDotAI/aai-ws ~/aai-ws
```

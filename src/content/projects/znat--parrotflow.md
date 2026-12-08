---
repo: "znat/parrotflow"
name: "parrotflow"
description: "Scriptable local dictation that uses the text on your screen to fix names, and your rules to format numbers, dates, and links."
readmeQualityOk: true
url: "https://github.com/znat/parrotflow"
homepage: "https://parrotflow.io"
language: "Swift"
languages: ["Swift"]
languagePcts: [79]
topics: ["dictation", "macos", "parakeet", "speech-to-text", "whisper", "wispr-flow", "wispr-flow-alternative"]
stars: 16
forks: 5
openIssues: 0
closedIssues: 39
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-30T11:09:49Z"
lastCommitAt: "2026-12-08T13:47:03Z"
lastReleaseAt: "2026-08-26T20:45:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 54
maintainers: ["znat", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d6ef1de0a909f998c8dc795e0f8854971eacee1b996131204f3bb7d4001c7256/znat/parrotflow"
discussionCount: 1
---

# ParrotFlow

## Dictation for builders.

Local dictation for macOS that you can program.

**[Install](#install)** · [What it does](#what-it-does) · [Documentation](https://github.com/znat/parrotflow/blob/HEAD/docs/README.md) · [Website](https://parrotflow.io)

https://github.com/user-attachments/assets/bfdeb558-cd49-4a70-8605-a5ede1bd8f00

## Install

ParrotFlow needs Apple silicon and macOS 15+. It uses about 2 GB of disk and 1 GB of memory.

```sh
brew install znat/tap/parrotflow
```

The script installs the same app, in the same place.

```sh
curl -fsSL https://raw.githubusercontent.com/znat/parrotflow/main/scripts/install.sh | sh
```

## What it does

Five things, one example each. Each picture is a still from the video, and the
config under it is what does it.

### 1. Your own rules

A rule is a pattern and what replaces it, or a small script of your own.
These three turn a PR number into a link, a first name into a Slack mention,
and a spoken price into digits.

> *"PR 478"* → ***#478*** &nbsp;·&nbsp; *"Siobhan"* → ***&#64;siobhan*** &nbsp;·&nbsp; *"forty nine dollars ninety nine"* → ***$49.99***

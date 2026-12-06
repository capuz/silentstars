---
repo: "drake-agent/dasks-kit"
name: "dasks-kit"
description: "A task board your coding agents share: cards, specs, a runner that builds them, a captain that steers. One Mac or many."
readmeQualityOk: true
url: "https://github.com/drake-agent/dasks-kit"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [81]
stars: 6
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-11-03T13:18:35Z"
lastCommitAt: "2026-12-06T11:25:21Z"
lastReleaseAt: "2026-12-04T11:07:45Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 86
undervaluedScore: 46
maintainers: ["drake-agent"]
openGraphImageUrl: "https://opengraph.githubassets.com/9bcd83625c87b91fd2d416938e8fbc7bad372f24ae9fa23f79751ebb2d6126df/drake-agent/dasks-kit"
---

**English** · [한국어](https://github.com/drake-agent/dasks-kit/blob/HEAD/README.ko.md)

> **Attention is limited and the most valuable thing you have.**
> So agents carry the work, and every question that reaches you has to earn it.

A task board on your Mac that you and your coding agents share.

**Write the card, let Claude Code or Codex claim it, get a draft PR back. You decide what merges.** The board's
database is a plain git repo of YAML and Markdown files, so every change is a commit you can read, diff and revert.
Nothing listens beyond `127.0.0.1` unless you put the board on your own network for a [fleet](#captain-and-fleet).

[Install](#install) · [See it](#see-it) · [What you get](#what-you-get) · [Use it](#use-it) · [Runner](#runner) ·
[Captain and fleet](#captain-and-fleet) · [How it works](#how-it-works) · [Uninstall](#uninstall) ·
[For agents](#for-agents)

## Install

Needs macOS, a Node release with its security fixes (22.23.4+, 24.22.1+ or 26.12.1+), git and python3. `gitleaks` is needed to push (the installer offers `brew install gitleaks`).

**Path 1: let your agent do it.** Paste this into Claude Code (or Codex):

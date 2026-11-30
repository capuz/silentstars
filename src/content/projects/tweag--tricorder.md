---
repo: "tweag/tricorder"
name: "tricorder"
description: "Tricorder provides simple, fast, focused feedback when hacking on Haskell (with or without LLM agents)."
readmeQualityOk: true
url: "https://github.com/tweag/tricorder"
language: "Haskell"
languages: ["Haskell"]
languagePcts: [95]
topics: ["agent", "cli", "developer-tools", "feedback-loop", "haskell", "llm", "tui"]
stars: 72
forks: 13
openIssues: 8
closedIssues: 121
watchers: 2
contributors: 22
recentReleases: 6
createdAt: "2026-04-07T10:38:54Z"
lastCommitAt: "2026-11-30T12:29:05Z"
lastReleaseAt: "2026-10-02T13:30:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 44
maintainers: ["Gipphe", "dependabot[bot]", "michael-xavier-well"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1203748195/52dee94b-c588-4067-99ee-6470e6dc3445"
---

# Tricorder

Tricorder aims to empower users developing programs with Haskell and LLM
coding agents. It does so by providing operations to surface the right
information required at a given stage: documentation, build status,
diagnostics, etc.

> ℹ️ More information about how to use `tricorder` can be found in [this presentation](https://youtu.be/vDmyl0ZJRF8?t=4815)
> for the Haskell Foundation's "Haskell and AI Workshop".

Like similar tools (`ghcid`, `ghciwatch`), it builds the code continuously on
every change, presents diagnostics, and runs the tests afterwards. However,
Tricorder offers other advantages:

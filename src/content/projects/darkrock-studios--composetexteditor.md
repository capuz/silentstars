---
repo: "Darkrock-Studios/ComposeTextEditor"
name: "ComposeTextEditor"
description: "Compose's missing Rich Text editor"
readmeQualityOk: true
url: "https://github.com/Darkrock-Studios/ComposeTextEditor"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [99]
stars: 80
forks: 5
openIssues: 1
closedIssues: 36
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2024-12-22T03:15:59Z"
lastCommitAt: "2026-12-29T22:50:26Z"
lastReleaseAt: "2025-12-25T05:05:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 49
maintainers: ["Wavesonics", "jvziyaoyao", "JBou"]
openGraphImageUrl: "https://opengraph.githubassets.com/72a2cc35e64db81d7dac22a8676481818f2f049f91941693d070bf07fda6df1f/Darkrock-Studios/ComposeTextEditor"
---

# Compose Text Editor

![badge-jvm] ![badge-android] ![badge-wasm] ![badge-ios] ![badge-mac-arm]

Compose has been missing a **Rich Text Editor** since its inception.
I've [taken a crack](https://github.com/Wavesonics/richtext-compose-multiplatform) at this
previously, as have [others](https://github.com/MohamedRejeb/Compose-Rich-Editor).

However, they have all suffered from fundamental limitations in `BasicTextField`, the foundation of
all text entry in Compose.

This project is an attempt to re-implement text entry from scratch to finally have a
solution to the various problems.

### Why?

I've been trying to implement a [spell checking](https://github.com/Wavesonics/SymSpellKt) text
field in Compose, and keep running up against
the limitations of `BasicTextField`. Pretty much out of options, I decided to see what it might take
to replace `BasicTextField` with something that solved all of my needs.

And now, it's working, and at this point, working pretty well.

---
repo: "mickeyl/lsaudio"
name: "lsaudio"
description: "Who is making noise? List and kill audio-playing processes on macOS."
readmeQualityOk: true
url: "https://github.com/mickeyl/lsaudio"
language: "Swift"
languages: ["Swift"]
languagePcts: [92]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-06-07T09:52:49Z"
lastCommitAt: "2026-12-24T12:33:02Z"
lastReleaseAt: "2026-08-21T13:45:02Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 55
undervaluedScore: 12
maintainers: ["mickeyl"]
openGraphImageUrl: "https://opengraph.githubassets.com/a93abac68a36241254888b45faf46c65ccbf489fd5b6d5c2b923c85752aef38f/mickeyl/lsaudio"
---

# lsaudio — List Audio Processes

A zero-dependency CLI for macOS that answers one question: **who is making
noise right now?** It lists every process that is currently playing or
recording audio — and can selectively kill the culprits.

The repository also contains **LSAudio for macOS**, a native macOS 26 menu-bar
app. It uses the same CoreAudio discovery and filtering module as the CLI and
provides its complete functionality through a professional SwiftUI interface.

## Motivation

It rattles, it dings, it pings. Modern systems (and, let's be honest,
LLM-powered coding agents) love to spawn processes that emit sound — a stray
`afplay` to "test" something, a forgotten `say`, a speech synthesizer, a
browser helper with an autoplaying tab — and then never clean up after
themselves. macOS offers no built-in way to see which processes are using
audio. `lsaudio` makes the invisible audible noise visible:

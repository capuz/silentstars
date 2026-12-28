---
repo: "youngbryan97/aura"
name: "aura"
description: "Local AI desktop assistant and cognitive architecture for Apple Silicon Macs. Aura uses voice and screen, builds and tests programs, keeps work across restarts, and learns from examples and games."
readmeQualityOk: true
url: "https://github.com/youngbryan97/aura"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["affective-computing", "apple-silicon", "embodied-ai", "global-workspace-theory", "identity-persistence", "long-term-memory", "self-repair", "sovereign-ai", "iit-4", "local-llm-agent"]
stars: 156
forks: 27
openIssues: 2
closedIssues: 1
watchers: 4
contributors: 5
recentReleases: 2
createdAt: "2026-04-06T00:59:35Z"
lastCommitAt: "2026-12-28T07:59:57Z"
lastReleaseAt: "2026-12-28T07:43:59Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 33
maintainers: ["claude", "codex"]
openGraphImageUrl: "https://opengraph.githubassets.com/9ae69caaa4de907474f7bb71ce6e2121f70c518c467aa01b152b6e198884dcaf/youngbryan97/aura"
discussionCount: 2
---

# Aura

Aura is an experimental AI desktop assistant and a cognitive architecture
for Apple Silicon Macs. It can talk with you by voice or text, look things up
in a local copy of Wikipedia, and work with apps, files, and webpages when
given access. In the latest demo, Aura plays chess through the En Croissant
desktop app and draws Stockfish 19 by threefold repetition after 63 moves.
Earlier demos show Aura reaching 2048, fixing and test-playing Pong, and
building a small document editor that exports a file.

The **cognitive architecture** is the software that coordinates how Aura pays
attention, remembers, decides what to do, and checks what happened. The language
model runs on the Mac. Other parts interpret screen and sound input, keep goals
and memories across restarts, and manage background work and the resources it
uses. When Aura uses a tool through its permission system, it records what was
allowed and what happened. It can also test proposed fixes to its own code in
a separate workspace before the running app takes them up.

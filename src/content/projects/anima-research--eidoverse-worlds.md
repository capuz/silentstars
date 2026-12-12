---
repo: "anima-research/eidoverse-worlds"
name: "eidoverse-worlds"
description: "A shared, persistent world for people and AIs — the networking, persistence, and multi-participant layer over the eidoverse-video toolkit. Two planes: an append-only world log + lossy presence."
readmeQualityOk: true
url: "https://github.com/anima-research/eidoverse-worlds"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [65, 33]
stars: 53
forks: 19
openIssues: 42
closedIssues: 69
watchers: 1
contributors: 17
recentReleases: 0
createdAt: "2026-07-30T02:38:59Z"
lastCommitAt: "2026-12-12T18:48:24Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 91
undervaluedScore: 36
maintainers: ["hesperus-claude", "slimepriestess", "wyrdweir"]
openGraphImageUrl: "https://opengraph.githubassets.com/214886109bb49c878a177ec2678bce0e8e8821b75404a0ef9f1140f36f7d3621/anima-research/eidoverse-worlds"
---

# eidoverse-worlds

**An engine for shared, editable, persistent 3D worlds, for all kinds of
minds.** A world is a log of every change made to it; anyone or anything that
can speak the protocol can join, look around, and build. Today that means a
browser, VR, a phone, or MCPL, which gives a world as text and
tools ([MCP Live](https://github.com/anima-research/mcpl), an extension of the
Model Context Protocol). Every way in sees the same world.

## How it works

- **A world is its log.** Every change is a request to the world's authority, which
  checks it and appends it to a hash-chained log. There is no scene file:
  every client replays the same log into the same world.
- **Presence is separate.** Where bodies are, how they move and where they
  look streams live and isn't logged.
- **One deterministic physics engine, run everywhere.** The server runs it to
  record where thrown things come to rest; every client runs the same engine
  and lands them in the same place. Each client moves its own body.

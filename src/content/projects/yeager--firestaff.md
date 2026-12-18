---
repo: "yeager/firestaff"
name: "firestaff"
description: "🔥 Source-faithful Dungeon Master engine — DM1, CSB, DM2, DM Nexus and Theron's Quest on modern hardware. macOS, Windows, Linux, Steam Deck."
readmeQualityOk: true
url: "https://github.com/yeager/firestaff"
homepage: "https://github.com/yeager/firestaff/releases/latest"
language: "C"
languages: ["C"]
languagePcts: [88]
topics: ["c", "chaos-strikes-back", "cross-platform", "deterministic", "dungeon-master", "game-engine", "linux", "macos", "open-source", "preservation"]
stars: 19
forks: 4
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 5
recentReleases: 10
createdAt: "2026-04-20T09:05:45Z"
lastCommitAt: "2026-12-18T05:41:42Z"
lastReleaseAt: "2026-10-30T10:27:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 100
undervaluedScore: 63
maintainers: ["yeager"]
openGraphImageUrl: "https://opengraph.githubassets.com/840204a936ca68f639a3195ebd57aad8f50c394b83158e893526ce3ee6770e43/yeager/firestaff"
fundingLinks: ["GITHUB:https://github.com/yeager"]
discussionCount: 0
---

# Firestaff

Firestaff is a clean-room engine for the Dungeon Master games. It reads the
original files you own, identifies each edition by its content hash and keeps
that data separate from the program.
Native English DM1 tests cover Luck during monster attacks, Giggler theft,
inventory effects, projectile-pool reclamation and source hand/payment order.
The reclamation tests cover constructed native and paid-caller cases. The new
runtime also passes a local original-media first-Gold prefix with normal
resources; full-pool reuse in original media and a fresh full campaign remain
unverified.

Firestaff has bounded native routes for Dungeon Master, Chaos Strikes Back,
Dungeon Master II: Skullkeep and Theron's Quest using verified original media.
Nexus is available in the launcher and has Saturn data and asset support, but
does not yet reach playable gameplay through Firestaff. Coverage is deliberately
conservative: a route is available only when the selected edition has a
verified native handoff. Full campaign, save and visual parity remain active work for all five games.

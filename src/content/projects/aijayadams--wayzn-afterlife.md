---
repo: "aijayadams/wayzn-afterlife"
name: "wayzn-afterlife"
description: "Keeping a Wayzn dog door alive after the company shut down: inspecting the controller board, and an ESP32 that replaces its cloud brain (local Home Assistant API)"
readmeQualityOk: true
url: "https://github.com/aijayadams/wayzn-afterlife"
language: "Python"
languages: ["Python", "C++"]
languagePcts: [51, 48]
stars: 7
forks: 0
openIssues: 2
closedIssues: 0
watchers: 5
contributors: 2
recentReleases: 0
createdAt: "2026-11-22T03:41:47Z"
lastCommitAt: "2026-12-16T02:11:23Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 34
maintainers: ["aijayadams", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/5f2e04215920a5b6628fa205c8e04d7077e2c703d653322b82e2c50f61805082/aijayadams/wayzn-afterlife"
---

# wayzn-afterlife

**Your Wayzn dog door doesn't have to die with the cloud, and it can come back better.**

Wayzn is shutting its service down in March 2027. The door itself is a good machine: a
strong motor, a careful motor controller and a thermal sensor that sees your dog. Only its
"brain" depends on the cloud. Replace the brain and the door runs entirely on your own
network.

| | What it is | Status |
|---|---|---|
| **[Phase A](#phase-a-an-esp32-brain-for-your-door)** | An ESP32 dev board wired to the door's own control board, replacing the cloud brain | **Works today**, in a real door every day. **Start here.** |
| **[Phase B](#phase-b-our-own-control-board)** | A new control board that replaces Wayzn's: same size and connectors, and the ESP32 drives the motor itself | **First board built**, being tested on the bench. Not ready for a door yet |

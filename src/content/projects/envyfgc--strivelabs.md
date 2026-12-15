---
repo: "ENVYFGC/StriveLabs"
name: "StriveLabs"
description: "A UE4SS mod for Guilty Gear Strive that adds an ingame overlay displaying frame data, hitboxes, tension info, and a community-driven combo library with video playback, plus a Discord bot pipeline for crowd sourcing combos."
readmeQualityOk: true
url: "https://github.com/ENVYFGC/StriveLabs"
language: "C++"
languages: ["C++"]
languagePcts: [82]
topics: ["ggst", "ggst-mod", "ggst-replays", "ggst-utilities", "guilty-gear", "guilty-gear-strive"]
stars: 15
forks: 4
openIssues: 1
closedIssues: 9
watchers: 0
contributors: 3
recentReleases: 4
createdAt: "2026-03-21T04:40:08Z"
lastCommitAt: "2026-12-15T16:56:24Z"
lastReleaseAt: "2026-10-19T07:50:41Z"
status: "thriving"
tags: []
healthScore: 92
undervaluedScore: 65
maintainers: ["ENVYFGC", "Poldraunic", "Idaret"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1187730016/9c9f3b11-0144-4d88-9e45-b8a4b3fcfc10"
---

# StriveLabs

StriveLabs is a UE4SS mod for Guilty Gear Strive. It adds frame data, hitboxes, meter info, wall damage, replay takeover and recordings to the game itself, so you don't need anything open on the side.

> StriveLabs is developed with AI assistance (Claude). Everything is tested in game before release.

## What it does

- A frame bar that shows startup, active and recovery frames as you play, with an optional row of inputs under it. You can show both players or just P1 or P2, for the frame bar and the input row separately. It can draw long stretches as one block with their last few frames as cells, and mark moves that came out on the first frame they could. It can also show which active frame a move hit on, the gaps between stuns, and a countdown of the stun and recovery frames left, and fold long stretches after 2 to 30 frames, or never.
- Hitboxes and hurtboxes.
- Meters for tension gain, burst, tension pulse, tension penalty and wall damage.
- Replay takeover, so you can jump into either side of a replay and play it out yourself. Replay Assist can start you a moment early, so you're already in the flow when control is handed to you.
- Recordings.

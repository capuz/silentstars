---
repo: "fattymango/gegen"
name: "gegen"
description: "Free, local match analysis for amateur football from a single video (Veo footage): tracking, stats, heatmaps and a tactical board."
readmeQualityOk: true
url: "https://github.com/fattymango/gegen"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [75, 21]
topics: ["amateur-football", "computer-vision", "fastapi", "football", "football-analytics", "heatmap", "local-first", "object-detection", "object-tracking", "player-tracking"]
stars: 10
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2026-12-13T12:42:03Z"
lastCommitAt: "2026-12-14T09:42:36Z"
lastReleaseAt: "2026-12-13T13:37:40Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 16
maintainers: ["fattymango"]
openGraphImageUrl: "https://opengraph.githubassets.com/aebc8eceb9d0556571bddab9fa99b5447cd99ac737c9391c3ef154c42013d0cb/fattymango/gegen"
---

Runs on your own computer. Your footage never leaves it.</p>

Veo Go films and follows your match but gives you no analytics. Gegen takes the video you download and works out
the rest: who was where, who had the ball, every shot, and how each player played.

## What you get

- **Every player and the ball tracked**, teams split by kit, the referee recognised
- **A tactical board** that moves with the video
- **Player cards**: heatmap, passes, shots, distance and top speed
- **Team stats**: possession, passes, shots, progressive passes, ball lost, pressing
- **Match momentum and a shot list**: click any moment to jump to it in the video
- **Shot review**: confirm, fix or add shots in a click; the stats update as you go

| | |
|---|---|
|  |  |
|  |  |

## Quick start

You need git, Python 3.12 (or [uv](https://docs.astral.sh/uv/)), and Node 20+. An NVIDIA GPU is strongly
recommended: on a CPU a full match takes hours, and automatic pitch mapping needs one.

```bash
git clone https://github.com/fattymango/gegen && cd gegen
./install.sh
.venv/bin/python -m gegen.api
```

On Windows, run `powershell -ExecutionPolicy Bypass -File install.ps1`, then `.venv\Scripts\python -m gegen.api`.

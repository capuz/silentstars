---
repo: "shenwz1986/skyuse-win"
name: "skyuse-win"
description: "skyuse-win — Windows-focused fork of Open Skydive: full-auto desktop mode, Doubao Seed-Realtime screen streaming, two-mode settings, Windows UIA controls and game automation."
readmeQualityOk: true
url: "https://github.com/shenwz1986/skyuse-win"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [95]
topics: ["chess", "desktop-automation", "doubao", "electron", "realtime", "voice-control", "windows", "xiangqi"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 15
recentReleases: 6
createdAt: "2026-12-17T11:50:12Z"
lastCommitAt: "2026-12-28T14:41:59Z"
lastReleaseAt: "2026-12-28T14:43:40Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 59
maintainers: ["Liuziyu77", "qiaowoo", "SYuan03"]
openGraphImageUrl: "https://opengraph.githubassets.com/663c1bb0bd13e1053e0161a44b1c5ac96dcc6d435081e82540daeb0684e87189/shenwz1986/skyuse-win"
discussionCount: 0
---

# skyuse-win

**skyuse-win** is a Windows-focused fork of [Open Skydive](https://github.com/Valen-Team/open-skydive) (Apache-2.0), now rebased on upstream **v0.6.1** plus this fork's realtime, full-auto and game-automation layer.

What this fork adds on top of upstream:

- **Realtime mode** — Doubao Seed-Realtime screen stream (≤2 FPS) with a ~1.1 s spoken trigger, early text parsing, `click2` two-point actions, frame-size/backpressure limits and idle keep-alive.
- **Full-auto mode** and **two-mode settings** — one switch for desktop control + full auto + realtime; a separate custom mode still exposes all upstream options (auto-run, AX, task review, incremental voice, etc.).
- **Chess / game helpers** — `click2` move prompts for chess goals and an optional extra-instructions box for board calibration; measured ~2–4 s per decision and 6 legal Xiangqi moves in ~60 s on Windows.
- **Pointer shortcuts** — `点击这里` / `click here` clicks at the current mouse position; `点击它` / `click it` follows the last mark (inspired by OpenSkydive-Windows).

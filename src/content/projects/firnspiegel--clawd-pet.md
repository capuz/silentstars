---
repo: "firnspiegel/clawd-pet"
name: "clawd-pet"
description: "Windows desktop pet of Claude Code's mascot Clawd · pure C + Win32, a single 150 KB exe, can link up with Claude Code"
originalDescription: "Claude Code 吉祥物 Clawd 的 Windows 桌宠 · 纯 C + Win32，单个 150 KB exe，可联动 Claude Code"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/firnspiegel/clawd-pet"
language: "C"
languages: ["C", "Objective-C"]
languagePcts: [73, 26]
stars: 5
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-10-24T02:26:59Z"
lastCommitAt: "2026-12-29T08:03:05Z"
lastReleaseAt: "2026-10-24T04:37:55Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 85
undervaluedScore: 65
maintainers: ["firnspiegel", "Crepusveniet", "mxdyzmx"]
openGraphImageUrl: "https://opengraph.githubassets.com/7b58547db3158177d04da64097fe2ec3bb9cb250eace2e6301d870cbbbeec7df/firnspiegel/clawd-pet"
discussionCount: 0
---

# clawd-pet

Windows / macOS desktop pet of Claude Code's mascot Clawd. The Windows version is pure C + Win32 API, a single exe (about 200 KB) with no runtime library dependencies, using about 0.2% CPU while running in the background. The macOS version shares the same state machine and pixel art, with the shell swapped to Cocoa, and the output is a Clawd.app.

> Fan work, unaffiliated with Anthropic. The Clawd character is owned by Anthropic.

## Features

- Stands on the taskbar, blinks, looks around, walks back and forth, and occasionally hops
- Click it and it jumps and shows hearts (sometimes with a backflip); drag it and it raises its hands and kicks its legs, can be flung and thrown, and bounces off walls; while it's airborne, click near it (no need to hit it exactly) to catch it, then throw it again
- If you don't touch the computer for 5 minutes, it lies down to sleep and shows zzz, waking as soon as you move; right-click “Go to sleep” to keep it asleep, then right-click “Wake it up” (the tray has “Wake all up”) or click it to wake it
- Backflip: when idle it occasionally does one on its own, and it may also flip when celebrating after Claude Code finishes a task;…

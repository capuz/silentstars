---
repo: "TheForgotten69/RimStack"
name: "RimStack"
description: "A fast Rimworld Mod Manager written in Rust"
readmeQualityOk: true
url: "https://github.com/TheForgotten69/RimStack"
homepage: "https://theforgotten69.github.io/RimStack/"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["manager", "mod", "rimworld"]
stars: 151
forks: 18
openIssues: 60
closedIssues: 72
watchers: 3
contributors: 7
recentReleases: 7
createdAt: "2026-10-11T13:55:39Z"
lastCommitAt: "2026-12-22T20:16:30Z"
lastReleaseAt: "2026-10-17T12:47:06Z"
status: "thriving"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 89
undervaluedScore: 33
maintainers: ["TheForgotten69", "MrSlavaW"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1414395169/eca8102c-9a15-42fa-a227-d5241b2f0f82"
fundingLinks: ["GITHUB:https://github.com/TheForgotten69", "KO_FI:https://ko-fi.com/theforgotten69", "PATREON:https://patreon.com/theforgotten69"]
---

Free, open source, native. For RimWorld 1.6 and 1.7.

## Fast, for real

Same machine, same install (1,853 mods, 101 active), launch to mod list on screen:

| | RimStack | RimSort 1.15.0 |
|---|---|---|
| Mod list on screen | **0.2 s** | 7.0 s |
| Window up | **0.27 s** | 0.65 s |

About 35 times faster to your mod list. RimSort's numbers are the average of three runs, from launch until it logs that its window started and that its lists are filled. RimStack's come from its own timer from process start (it prints `mods_shown_ms`). Every mod's `About.xml` is read in 0.12 s.

RimStack is a native app, and it never re-runs a check it already did, so filtering, scrolling, sorting and saving stay instant with thousands of mods. Run both on your own install and see.

## Live, always

You never press Refresh. While the window is open, RimStack looks at your mods, saves and the game every two seconds and updates by itself:

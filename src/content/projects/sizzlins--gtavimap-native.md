---
repo: "sizzlins/gtavimap-native"
name: "gtavimap-native"
description: "Ultra-lightweight native Windows Rust GTA VI 6 map collectible tracker (0 MB GPU VRAM), with a map and tracks the player in a live game"
readmeQualityOk: true
url: "https://github.com/sizzlins/gtavimap-native"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
stars: 7
forks: 1
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-09T11:15:06Z"
lastCommitAt: "2026-12-14T19:51:26Z"
lastReleaseAt: "2026-12-13T19:11:50Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 100
undervaluedScore: 63
maintainers: ["sizzlins", "eitchtee"]
openGraphImageUrl: "https://opengraph.githubassets.com/b906c0291356c81eeb1696d6c03988fd6e60f37127f22d1fb4808b81334e28c3/sizzlins/gtavimap-native"
---

# GTAVIMap Native

A small native Windows companion map (a single ~1 MB `.exe`, written in Rust with Win32/GDI) for tracking GTA VI collectibles alongside LarpCity and VODKA. It renders on the CPU (0 MB dedicated GPU VRAM, usually 20 to 45 MB of RAM; a maximized 4K view holds more tile cache), so you can `Alt+Tab` to it on 8 GB GPUs without triggering VRAM spillover.

Download the [latest release](https://github.com/sizzlins/gtavimap-native/releases/latest) and run `GTAVIMap.exe`. Community: [Fluxer](https://fluxer.com/channels/1578808364215840768/1580864011774197761).

## Start in 30 seconds

1. Copy `mod\gtavimap_sync.luau` and `mod\gtavimap_waypoint.luau` into your runner's `scripts\` folder (VODKA: `vodka\scripts\`, LarpCity: `bin\scripts\`). Skip this step if you only want offline save sync.
2. Launch the game through LarpCity or VODKA.
3. Launch `GTAVIMap.exe`. It attaches on its own. `Alt+Tab` between game and map while you play.

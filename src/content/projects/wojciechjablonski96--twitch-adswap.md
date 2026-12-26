---
repo: "wojciechjablonski96/twitch-adswap"
name: "twitch-adswap"
description: "Blocks Twitch's stitched video ads. Available as a browser extension for Chrome and Firefox, a userscript, and a uBlock Origin scriptlet."
readmeQualityOk: true
url: "https://github.com/wojciechjablonski96/twitch-adswap"
homepage: "https://github.com/wojciechjablonski96/twitch-adswap/releases/latest"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["ad-blocker", "adblock", "hls", "tampermonkey", "twitch", "twitch-adblock", "ublock-origin", "userscript", "violentmonkey", "ublock-origin-scriptlet"]
stars: 7
forks: 0
openIssues: 3
closedIssues: 46
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-10T19:36:41Z"
lastCommitAt: "2026-12-26T10:29:23Z"
lastReleaseAt: "2026-12-11T12:11:00Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 64
maintainers: ["wojciechjablonski96", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1491763891/714550ad-41cc-4e1b-8f63-8013e0183916"
---

> **Unofficial project**, not affiliated with or endorsed by Twitch. Blocking ads may go against the Twitch Terms of
> Service. See the [disclaimer](#disclaimer).

When Twitch stitches an ad into a live stream, AdSwap gives the player the same stream without the ad, fetched as
another Twitch player, so the stream keeps playing instead of the ad.

## How it works

1. The Twitch player downloads its HLS playlists inside a Web Worker. AdSwap replaces
   `window.Worker`. When Twitch creates the player worker, AdSwap reads its source and puts a
   `fetch` hook in front of it.
2. The hook reads the master playlist (`usher.ttvnw.net/api/[v2/]channel/hls/<channel>.m3u8`) and
   records the available qualities.
3. Every time the media playlist refreshes (about every 2 seconds), the hook looks for ad
   markers (`stitched`, `twitch-stitched-ad`, ...). The break is over when they are gone, or as soon
   as Twitch marks the return to the live (a `twitch-stream-source` range set to `live`, after the
   last ad, followed by two live segments): Twitch keeps the ads in the playlist for about 30 s more.
4.

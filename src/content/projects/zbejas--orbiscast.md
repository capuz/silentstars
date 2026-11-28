---
repo: "zbejas/orbiscast"
name: "orbiscast"
description: "A Discord IPTV streaming bot."
readmeQualityOk: true
url: "https://github.com/zbejas/orbiscast"
homepage: "https://zbejas.io/projects/orbiscast/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["discord", "discord-bot", "docker", "iptv", "iptv-player", "streaming"]
stars: 25
forks: 10
openIssues: 0
closedIssues: 1
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2025-03-13T14:07:26Z"
lastCommitAt: "2026-11-28T12:11:18Z"
lastReleaseAt: "2025-03-17T16:46:03Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 94
undervaluedScore: 60
maintainers: ["zbejas"]
openGraphImageUrl: "https://opengraph.githubassets.com/cc5a31725de386368db56e0fc9843f470a013d18aa19515884e03b5635de8467/zbejas/orbiscast"
---

# OrbisCast

OrbisCast streams IPTV channels and on-demand Plex or Jellyfin media into Discord voice channels. A browser-based WebUI manages the bot, IPTV sources, channel visibility, the EPG, media sources, Discord permissions, streaming settings, and logs. Configuration lives in SQLite, not in environment variables.

Each media source adds a virtual on-demand channel. When selected in Discord it joins the voice channel and loops a branded placeholder. Playback starts only when someone picks a movie or episode in the WebUI. One queue can mix Plex and Jellyfin items, with play, pause, resume, stop, skip, reorder, shuffle, and clear. OrbisCast saves playback progress, so the Dashboard and Media page offer Continue watching with Resume from the last position. The Dashboard lists the viewers currently in the stream voice channel, and the viewer count stays visible in the now-playing surfaces on every page. When an episode is finished, it recommends the next episode of that series.

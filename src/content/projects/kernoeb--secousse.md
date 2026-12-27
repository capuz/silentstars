---
repo: "kernoeb/secousse"
name: "secousse"
description: "Open-source alternative Twitch desktop client with multi-stream grid and pop-out windows. Built with Tauri 2, React, TypeScript, and Rust."
readmeQualityOk: true
url: "https://github.com/kernoeb/secousse"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [68, 30]
topics: ["desktop-app", "hls", "irc-chat", "react", "rust", "tauri", "twitch", "twitch-alternative", "twitch-client"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-01-31T20:32:56Z"
lastCommitAt: "2026-12-27T12:46:00Z"
lastReleaseAt: "2026-05-16T16:39:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 82
undervaluedScore: 54
maintainers: ["kernoeb", "DominikTobureto"]
openGraphImageUrl: "https://opengraph.githubassets.com/fdd80d94793b213c33e4bfe88fd4391320282f9b37ed543b68c27b7558631a63/kernoeb/secousse"
---

*Secousse* is French for "twitch", as in a sudden movement. It plays lives with your system's own video player, with no web browser inside.

## Features

- **Close to live**: about 1 second behind, with the quality adapted to your connection or picked by you
- **Rewind**: go back in a live when the channel keeps its past broadcasts
- **Grid**: up to 4 streams at once, with the sound of the one you select
- **Pop-out windows**: a stream in its own window, with its chat
- **Chat**: emotes from Twitch, 7TV, BTTV and FFZ, badges and replies
- **Your channels**: log in to see who is live among the channels you follow, and to write in the chat
- **English, French and Spanish**

**On Android**, one stream plays at a time, with its chat. Drag the video down to keep it in a corner while you browse, or leave the app to keep it in a small window over the others (Android 12 or later). There is no grid.

## Performance

| What | Result |
|---|---|
| Behind the live, 1 stream | 0.8 to 1.1 s |
| Memory, 1 stream | about 130 MB, stable over 2 hours |
| Processor, 1 stream | about 1 to 2 % |
| Processor, 4 streams | about 8 % |

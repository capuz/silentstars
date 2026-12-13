---
repo: "VireloHQ/Virelo"
name: "Virelo"
description: "Self-hosted video library with streaming playback, Shorts, search, favorites, and PWA support."
readmeQualityOk: true
url: "https://github.com/VireloHQ/Virelo"
homepage: "https://virelo.dev/"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [55, 36]
topics: ["fastify", "ffmpeg", "media-server", "nodejs", "pwa", "react", "self-hosted", "shorts", "sqlite", "streaming"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-13T11:10:09Z"
lastCommitAt: "2026-12-13T19:23:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 51
maintainers: ["Riyoway", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/130d1be2945cdcd947b85017ddd8ce9a834bd2c55a9ee04f20e1f806b918d23a/VireloHQ/Virelo"
discussionCount: 0
---

&nbsp;

## Two ways to start

| | Browser app | Self-hosted server |
| --- | --- | --- |
| Video files | Folders on this device | Folders on your server |
| Where you watch | This device, or invited viewers over WebRTC | Devices on your trusted network |
| Accounts | Optional for hosting, unnecessary for local viewing | Administrator and user accounts |
| Movie / TV artwork | Locally generated thumbnails | Optional online title and artwork matching |

### In your browser

No installation or account required.

1. Open **[app.virelo.dev](https://app.virelo.dev/)**.
2. Choose your video folder and grant read access.
3. Browse, play, and build your first playlist.

Your folders are private by default. For temporary read-only access from another device, see [WebRTC hosting](https://github.com/VireloHQ/Virelo/blob/HEAD/apps/web/README.md#webrtc-hosting). Folder access and supported formats depend on your browser. The public browser app uses local thumbnails. Online title and artwork matching requires a configured Web deployment.

### On your own server

You'll need Node.js 22.23.4+, 24.22.1+, or 26.12.1+ within one of those release lines. Open a terminal in your video folder and run:

---
repo: "MrManny/drone-path"
name: "drone-path"
description: "Render your DJI drone's actual flight path on a 2D map video, ready to overlay on your footage."
readmeQualityOk: true
url: "https://github.com/MrManny/drone-path"
homepage: "https://dronepath.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
topics: ["davinci-resolve", "dji", "drone", "gpx", "kml", "mcp", "srt", "telemetry"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 291
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-27T15:19:40Z"
lastCommitAt: "2026-12-16T16:41:59Z"
lastReleaseAt: "2026-11-08T18:46:30Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 68
maintainers: ["devin-ai-integration[bot]", "MrManny", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/61813936d0bd5e0b4614a12fa81eab455e572ce33ba924c729d58c585cef7706/MrManny/drone-path"
---

# Drone Path

[Official website](https://dronepath.dev/)

Render flight-path map videos from DJI drone recordings (DJI Neo 2 and similar):
the actual flight path on a 2D or 3D map, ready to overlay over the drone recording.
You can also index a local recording library, search flights by location or camera
gaze, export combined tracks or standalone HTML maps with selectable basemaps, and
expose your library to AI agents via CLI or an MCP server.

*DJI footage near Hochosterwitz Castle, Austria, next to the synchronized
satellite map video rendered by Drone Path.*

Drone Path reads geo-coordinates from DJI's telemetry in two ways:

- **Embedded CAM meta (DVTM)** (DJI's protobuf stream) when the recording has one.
- **`.SRT` sidecar** next to the recording when no CAM meta stream is present.

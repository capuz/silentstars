---
repo: "axufuris/VoraMediaServer"
name: "VoraMediaServer"
description: "Vora Media Server: a free, self-hosted media server for movies, TV, music, podcasts, internet radio and live TV (IPTV, HDHomeRun, DVR), with apps for web, iOS, Apple TV, Android, Fire TV and Roku"
readmeQualityOk: true
url: "https://github.com/axufuris/VoraMediaServer"
homepage: "https://getvora.net"
language: "C#"
languages: ["C#", "TypeScript"]
languagePcts: [62, 36]
topics: ["docker", "dotnet", "dvr", "emby-alternative", "hdhomerun", "home-media-server", "iptv", "jellyfin-alternative", "live-tv", "media-server"]
stars: 17
forks: 2
openIssues: 6
closedIssues: 60
watchers: 0
contributors: 4
recentReleases: 6
createdAt: "2026-09-27T18:33:04Z"
lastCommitAt: "2026-12-15T16:59:42Z"
lastReleaseAt: "2026-11-29T06:56:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 56
maintainers: ["axufuris", "harikiran-lab", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0c3420afd87cc383373990588d3c6d523a9d791043445354bc85128be693abb6/axufuris/VoraMediaServer"
discussionCount: 5
---

# Vora

A self-hosted media server with a cinematic, template-themed client. Vora
indexes your media library and surfaces it through a modern UI with
support for movies, TV, music, IPTV with DVR, multi-server clients,
profiles, plugins, and scheduled visual templates.

## Community

- **Discord:** [discord.gg/X8UsBptTGB](https://discord.gg/X8UsBptTGB) —
  help, bug reports, feature requests, QA builds and release news
- **Reddit:** [r/VoraMediaServer](https://www.reddit.com/r/VoraMediaServer)
- **Website:** [getvora.net](https://getvora.net)
- **Issues:** [GitHub Issues](https://github.com/axufuris/VoraMediaServer/issues)

## Tech stack

- **Backend:** .NET 10, C#, minimal APIs (`Vora.Api`)
- **Database:** PostgreSQL with the `vector` extension, EF Core
- **Real-time:** SignalR (`/hubs/Vora`)
- **Frontend:** React + TypeScript + Vite + Tailwind (`Vora.Web`)
- **Container:** Single Docker image bundling the API and React client;
  FFmpeg + Comskip included for transcoding and DVR commercial detection.
  An optional, smaller **transcode worker** image lets other machines'
  GPUs take playback transcodes (see
  [Optional: transcode workers](#optional-transcode-workers))

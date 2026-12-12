---
repo: "oweitman/ioBroker.squeezeboxrpc"
name: "ioBroker.squeezeboxrpc"
description: "This is an alternative Adapter that uses the JSON/RPC-Protokoll to get data and send commands to the Logitech Media Server."
readmeQualityOk: true
url: "https://github.com/oweitman/ioBroker.squeezeboxrpc"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [96]
topics: ["iobroker", "smart-home", "home-automation", "lms", "logitech-media-server", "nodejs"]
stars: 18
forks: 11
openIssues: 2
closedIssues: 108
watchers: 4
contributors: 5
recentReleases: 0
createdAt: "2019-04-15T22:43:01Z"
lastCommitAt: "2026-12-12T21:30:53Z"
lastReleaseAt: "2024-11-24T23:52:47Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 97
undervaluedScore: 71
maintainers: ["github-actions[bot]", "dependabot[bot]", "oweitman"]
openGraphImageUrl: "https://opengraph.githubassets.com/45519b25f7a4a45bb96d0205dab63fb9d77546e4b146abf220447d5af3b8bdec/oweitman/ioBroker.squeezeboxrpc"
---

# ioBroker Logitech/Lyrion Squeezebox Adapter over JSON/RPC-Protocol

**Tests:** 

This is an alternative Adapter that uses the `JSON/RPC`-protocol to get data
and send commands to the Logitech Media Server/Lyrion Media Server ([LMS](https://de.wikipedia.org/wiki/Lyrion_Music_Server))
for controlling connected devices like

- native [squeezebox](https://de.wikipedia.org/wiki/Squeezebox),
- raspberry pi with additional audio module and small linux based firmwares
  like [picoreplayer](https://picoreplayer.org/) or [max2play](https://www.max2play.com).
- WiiM Multiroom Audio ([can talk to an LMS/Lyrion server](https://faq.wiimhome.com/en/support/solutions/articles/72000610226-how-to-stream-music-from-lms-to-your-wiim-device-with-squeezelite))
- with plugins chromecast, airplay or `UPnP/DLNA`-Devices

The `LMS`-Server can manage/provide very big music collections on harddrives
or `NAS`, connect to different streaming providers like `Spotify`, `Deezer`,
`Soundcloud`, `shoutcast`, `tunein`, `napster`, `pandora`, `tidal` and more

---
repo: "librats/ratcast"
name: "ratcast"
description: "Peer-to-peer voice calls, camera and low-latency screen sharing with sound for watching movies and games together, end-to-end encrypted, with no accounts and no central server. Built on librats, with libratcast, an open media transport library (an alternative to SRT and librist) for Windows and Linux and Mac OS X and Android."
readmeQualityOk: true
url: "https://github.com/librats/ratcast"
language: "C++"
languages: ["C++"]
languagePcts: [85]
topics: ["av1", "cpp", "discord", "librist", "srt", "streaming", "conference", "audio", "camera", "video"]
stars: 25
forks: 4
openIssues: 3
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-15T20:30:39Z"
lastCommitAt: "2026-12-27T15:25:07Z"
lastReleaseAt: "2026-10-27T17:55:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 67
undervaluedScore: 43
maintainers: ["DEgITx"]
openGraphImageUrl: "https://opengraph.githubassets.com/789978e3abb3ffe5a5c2f4dbd52d167586280effa11b569b26f90527ec7a06d8/librats/ratcast"
---

# ratcast

One person shares a movie, a game or a desktop, and the others watch it live while everyone talks,
at the screen's full resolution — 1440p and 4K at up to 60 fps. There is no account to create and
no service in the middle. You make a room, send the link, and
the picture goes straight from the sharer to each viewer, encrypted end to end.

ratcast is built on [librats](https://github.com/librats/librats). It comes in two parts:

- **ratcast**: the desktop app for Windows and Linux, with macOS (Apple Silicon) in preview,
  and the Android app, [on Google Play](https://play.google.com/store/apps/details?id=app.ratcast)
  (in preview too): watching a share, talking, a camera, and sharing the phone's screen with
  its sound.
- **libratcast**: the media transport underneath it. You can use it on its own, much like SRT
  or librist.

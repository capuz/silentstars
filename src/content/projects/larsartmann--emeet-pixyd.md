---
repo: "LarsArtmann/emeet-pixyd"
name: "emeet-pixyd"
description: "Auto-activation daemon for the EMEET PIXY and PIXY 2K dual-camera AI webcams on Linux. Call detection, face tracking, privacy mode, audio switching, DataStar web UI, Waybar integration, NixOS module."
readmeQualityOk: true
url: "https://github.com/LarsArtmann/emeet-pixyd"
homepage: "https://emeet-pixyd.lars.software"
language: "Go"
languages: ["Go"]
languagePcts: [69]
topics: ["automation", "camera", "daemon", "face-tracking", "go", "golang", "hid", "linux", "nix-flake", "nixos"]
stars: 14
forks: 7
openIssues: 3
closedIssues: 9
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-04-30T18:02:12Z"
lastCommitAt: "2026-12-29T15:33:11Z"
lastReleaseAt: "2026-12-14T09:55:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 68
maintainers: ["LarsArtmann"]
openGraphImageUrl: "https://opengraph.githubassets.com/d229793ff164ee0b3f8fd4cd0d5fc2b91daa175f9f3b9b761de6fbcb68a749b4/LarsArtmann/emeet-pixyd"
---

emeet-pixyd

  face tracking on call start · privacy mode on call end · audio switching · DataStar web UI

---

## Why

The EMEET PIXY is a great dual-camera AI webcam — but on Linux, you're stuck manually enabling face tracking before calls, switching audio sources, and remembering to enable privacy mode when you're done. **emeet-pixyd automates all of that.**

It watches `/proc` to detect when a video call starts (Zoom, Teams, Google Meet, anything that opens the camera), then:

1. **Activates** face tracking + noise cancellation
2. **Switches** your PipeWire audio source to the PIXY microphone
3. When the call ends, enters **privacy mode** (lens physically blocked)

No setup per app. No browser extension. Works with anything that opens `/dev/video*`.

New here? The docs [Start here](https://emeet-pixyd.lars.software/getting-started/) page picks the right path for your machine.

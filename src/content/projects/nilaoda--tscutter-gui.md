---
repo: "nilaoda/TSCutter.GUI"
name: "TSCutter.GUI"
description: "TSCutter.GUI is a cross-platform video editor with fast keyframe cutting, frame-accurate smart cutting, media muxing, and MPEG-TS analysis and repair tools."
readmeQualityOk: true
url: "https://github.com/nilaoda/TSCutter.GUI"
homepage: "https://nilaoda.github.io/TSCutter.GUI/"
language: "C#"
languages: ["C#", "C"]
languagePcts: [73, 24]
topics: ["cutter", "mpegts", "smart-cut", "ts", "video", "cli"]
stars: 37
forks: 7
openIssues: 2
closedIssues: 4
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-24T10:31:38Z"
lastCommitAt: "2026-12-31T11:25:25Z"
lastReleaseAt: "2026-12-27T14:02:27Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 93
undervaluedScore: 46
maintainers: ["nilaoda"]
openGraphImageUrl: "https://opengraph.githubassets.com/8bfbf9fe1679ed2d88acf06c0a368dccd69297ef332e023d05d7829ef5546ba8/nilaoda/TSCutter.GUI"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/nilaoda"]
---

TSCutter.GUI is a cross-platform video editor with fast keyframe cutting, frame-accurate smart cutting, media muxing, and MPEG-TS analysis and repair tools. Available for **Windows, macOS and Linux**.

**[Download the latest Beta](https://github.com/nilaoda/TSCutter.GUI/releases/latest)** · [User guide](https://github.com/nilaoda/TSCutter.GUI/blob/HEAD/docs/USAGE.md) · [Report an issue](https://github.com/nilaoda/TSCutter.GUI/issues)

To start the headless WebUI on Linux, run `TSCutterGUI --web-ui <port> <media-folder> <export-folder> [--lan [--ipv6]]`. Use `0` to assign a port automatically, or choose a port from 1024 to 65535. The two arguments name existing directories for opening media and saving exports, and can point to the same directory. The service listens on loopback by default. Use `--lan` to allow LAN access over IPv4, and add `--ipv6` to enable IPv6 as well.

## Video editing

| Mode | How it works |
| --- | --- |
| **Keyframe cutting** — default | Cut at compatible keyframes without re-encoding audio or video. |
| **Smart cut** | Choose any frame. Re-encode video near the cut points and copy the middle; audio and subtitles are not re-encoded. |

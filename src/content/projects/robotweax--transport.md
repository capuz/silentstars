---
repo: "Robotweax/transport"
name: "transport"
description: "Modern, MIT-licensed C++20 live media transport library for broadcast & streaming. Backwards compatible with SRT 1.5.7; adds AES-GCM, peer authentication, path MTU, selectable crypto backends and a roadmap towards post-quantum security."
readmeQualityOk: true
url: "https://github.com/Robotweax/transport"
homepage: "https://robotweax.ai/en/srt/"
language: "C++"
languages: ["C++"]
languagePcts: [78]
topics: ["arq", "audio", "broadcast", "fec", "robotics", "streaming", "transport-protocol", "udp", "video", "aes-gcm"]
stars: 30
forks: 3
openIssues: 4
closedIssues: 54
watchers: 1
contributors: 4
recentReleases: 8
createdAt: "2026-09-07T12:52:42Z"
lastCommitAt: "2026-12-20T14:53:41Z"
lastReleaseAt: "2026-11-05T06:31:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 50
maintainers: ["SRTPioneer"]
openGraphImageUrl: "https://opengraph.githubassets.com/583fec63f216360b7bdfd971927c31b42f95db5d2f84722ff2953949651df926/Robotweax/transport"
---

# Robotweax Transport

Robotweax Transport is an independent C++20 live media transport library under the MIT license.

It is backward compatible with the SRT 1.5.7 wire protocol (HSv5) and public C API (`<srt/srt.h>`), and the [compatibility matrix](https://github.com/Robotweax/transport/blob/HEAD/docs/compatibility.md) documents the extent. It interoperates with existing SRT endpoints such as FFmpeg, GStreamer, VLC, OBS Studio, and TSDuck.

## Why Robotweax Transport?

- **MIT license.** Commercial broadcast appliances, SDKs, and cross-platform applications can embed the library without copyleft obligations.
- **Clean-room C++20 code.** Robotweax Transport is written from scratch and is not a fork of `libsrt`. It has bounded protocol state, explicit compatibility boundaries, and reproducible automated tests.
- **Backward compatible with SRT 1.5.7.** It has the public C API (`<srt/srt.h>`), IPv4/IPv6 Caller/Listener/Rendezvous over HSv5, LiveCC/FileCC, and packet-filter FEC. Broadcast and Backup connection groups are built in. Only listener admission is disabled by default.

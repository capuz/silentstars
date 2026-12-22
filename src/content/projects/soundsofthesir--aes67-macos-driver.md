---
repo: "soundsofthesir/AES67_macos_Driver"
name: "AES67_macos_Driver"
description: "128-channel AES67 audio driver for macOS. Native Apple Silicon support with SwiftUI management app."
readmeQualityOk: true
url: "https://github.com/soundsofthesir/AES67_macos_Driver"
language: "C++"
languages: ["C++"]
languagePcts: [87]
topics: ["aes67", "apple-silicon", "audio-driver", "coreaudio", "dante", "macos", "network-audio", "professional-audio", "rtp"]
stars: 32
forks: 9
openIssues: 58
closedIssues: 143
watchers: 4
contributors: 5
recentReleases: 5
createdAt: "2025-10-20T20:26:37Z"
lastCommitAt: "2026-12-22T10:40:25Z"
lastReleaseAt: "2026-12-17T01:49:54Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 63
maintainers: ["soundsofthesir", "jay23606", "GhencianTimotei"]
openGraphImageUrl: "https://opengraph.githubassets.com/219f0b3c703fe94a7e7f2e36a6e08111c10809ed8d9941ebfb34c6cb132c58b0/soundsofthesir/AES67_macos_Driver"
---

# AES67 macOS Audio Driver

> **Experimental.** Not ready for production use.

An open-source AES67 network audio driver for macOS. It runs as a user-space Core Audio plug-in (AudioServerPlugIn, built on libASPL), so no kernel extension or security changes are needed.

## Status

**Tested with real hardware:**

- Receiving a 1-channel L24 stream from Riedel gear, with and without PTP. The stream had no packet loss over 10 minutes, and the audio played in Core Audio with no dropouts.
- Sending a 1-channel L24 stream, 48 kHz with 1 ms packets, that Artist plays. The packets went out on the interface named in the config, not the Mac's default route.
- PTP on a real network, on 18 November 2026. The driver locked to the grandmaster in about 10 seconds with unicast Delay_Req (`"hybrid": true`), and every Delay_Req got a reply. The measured path delay was 141 µs on one lock and 62 µs on the next. The rule for lock is stricter now, so it can take longer. In simulation with one Sync a second, the median is 28 seconds and the slowest run took 58.

These were short runs, about 15 minutes, on a dedicated USB Ethernet adapter with a static address.

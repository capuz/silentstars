---
repo: "Suz41/Fishbowl"
name: "Fishbowl"
description: "Run your own media server on Android with no root or Docker required. Full homelab automation on ARM64."
readmeQualityOk: true
url: "https://github.com/Suz41/Fishbowl"
homepage: "https://github.com/Suz41/Fishbowl/releases"
language: "Java"
languages: ["Java"]
languagePcts: [96]
topics: ["android", "arm64", "ffmpeg", "homelab", "jellyfin", "media-server", "no-root", "self-hosted", "streaming", "termux"]
stars: 98
forks: 9
openIssues: 4
closedIssues: 12
watchers: 1
contributors: 3
recentReleases: 3
createdAt: "2026-08-23T20:31:57Z"
lastCommitAt: "2026-12-28T07:30:19Z"
lastReleaseAt: "2026-10-18T17:23:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 38
maintainers: ["Suz41", "codex"]
openGraphImageUrl: "https://opengraph.githubassets.com/f28dc0e6a2a4a82fcc4fc3d167a545b65ed2409c6154e4a91d54aa916d5e28e8/Suz41/Fishbowl"
---

---

## About

Fishbowl turns an ARM64 Android phone or tablet into a self-contained local Jellyfin media server. Store personal media on internal storage or an attached drive and stream to TVs, browsers, and mobile clients on your local network, even with the screen off.

- **Fully Offline & Unprivileged:** No root, no Docker, no mandatory internet download on first setup, and no Fishbowl-operated cloud service. Remote Access (WAN) is disabled by default.
- **Modern Android Architecture (`targetSdk 35`):** APK-packaged 16 KiB-aligned native executables (`libdotnethost.so`, `libffmpeg.so`, `libffprobe.so`) with atomic symlink sync, `specialUse` foreground service, and transactional staged installation with rollback.
- **Adaptive Hardware Acceleration (`AUTO | HW | SW`):** Patched `FFmpeg 8.1.3-2` MediaCodec integration with `-ndk_codec 1 -ndk_async 1`, live 720p30 self-check, `DeviceCapabilityModel` alias deduplication, fingerprinted capability caching, hybrid single-stage fallback, and resource-aware 4-tier RAM/swap/thermal management.

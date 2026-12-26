---
repo: "PyanSofyan/V380Decoder"
name: "V380Decoder"
description: "Decode encrypted  stream from V380 camera"
readmeQualityOk: true
url: "https://github.com/PyanSofyan/V380Decoder"
language: "C#"
languages: ["C#"]
languagePcts: [100]
topics: ["cctv", "onvif", "reverse-engineering", "rtsp", "v380", "v380pro"]
stars: 30
forks: 21
openIssues: 13
closedIssues: 1
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2026-02-24T05:19:49Z"
lastCommitAt: "2026-12-26T20:35:45Z"
lastReleaseAt: "2026-06-16T07:30:19Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 62
undervaluedScore: 46
maintainers: ["AspirantDrago", "AzeoLXC", "PyanSofyan"]
openGraphImageUrl: "https://opengraph.githubassets.com/fa73f02e08fda4bf1f2862da164814cfe040eead831a7ce9da4d7b8fd66b8e61/PyanSofyan/V380Decoder"
---

# V380 Decoder

Extract video and audio from encrypted V380 camera. Newer V380 cameras use encryption for video and audio streams. This project is the result of reverse engineering the V380 Pro APK to discover the decryption methods.

This is a port of [prsyahmi/v380](https://github.com/prsyahmi/v380) with significant enhancements:
- ✅ Audio and video decryption
- ✅ RTSP server output
- ✅ ONVIF support
- ✅ Web UI and REST API for camera control
- ✅ Snapshot API
- ✅ Cloud relay streaming support
- ✅ H.265/HEVC streams (`0x28` keyframes and `0x29` inter frames)
- ✅ Automatic media decryption layout detection for protocol versions 20/21

## Media streaming compatibility

The decoder includes an
encrypted HEVC/cloud-stream decoder, automatic 16/20-byte header detection,
and protocol 20/21 decryption selection. H.265 RTP payload type 97 matches
its SDP description; legacy H.264 uses payload type 96.

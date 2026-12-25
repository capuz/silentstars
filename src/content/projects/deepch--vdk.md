---
repo: "deepch/vdk"
name: "vdk"
description: "Go libraries for streaming servers: RTSP, RTMP, SRT, MP4, fMP4, MPEG-TS, and WebRTC."
readmeQualityOk: true
url: "https://github.com/deepch/vdk"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["golang", "mp4", "mpeg-ts", "rtmp", "rtsp", "srt", "video-streaming", "webrtc"]
stars: 484
forks: 180
openIssues: 1
closedIssues: 57
watchers: 9
contributors: 23
recentReleases: 0
createdAt: "2019-11-30T20:52:18Z"
lastCommitAt: "2026-12-25T10:53:58Z"
lastReleaseAt: "2024-01-29T09:46:33Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 98
undervaluedScore: 38
maintainers: ["deepch", "codex"]
openGraphImageUrl: "https://opengraph.githubassets.com/1cce74634835d2bec308130656ef8f79e48e03c6e3ee3c023c6450ce2dd24929/deepch/vdk"
---

# vdk — Video Development Kit

vdk (Video Development Kit) is a Go library of pure-Go building blocks for
video streaming servers: RTSP, RTMP, SRT and DVRIP clients, MP4, fMP4, MPEG-TS,
FLV and Matroska (MKV) containers, a WebRTC muxer, H.264,
H.265, AAC and Opus parsers, and a GOP-aware fan-out queue. No cgo is
needed except for the optional ffmpeg bindings.

vdk powers [RTSPtoWebRTC](https://github.com/deepch/RTSPtoWebRTC),
[RTSPtoWeb](https://github.com/deepch/RTSPtoWeb),
[RTSPtoWSMP4f](https://github.com/deepch/RTSPtoWSMP4f) and the other
[projects built on it](#projects-built-on-vdk).

```bash
go get github.com/deepch/vdk@latest
```

Go 1.25 or newer.

## Contents

- [How it fits together](#how-it-fits-together)
- [Examples](#examples)
- [Packages](#packages)
- [Projects built on vdk](#projects-built-on-vdk)
- [Architecture in depth](https://github.com/deepch/vdk/blob/HEAD/docs/architecture.md)

## How it fits together

Everything is built around three types from package `av`: `CodecData`
describes a track, `Packet` carries one compressed frame, and
`Demuxer`/`Muxer` read and write packets. Any demuxer can feed any muxer.

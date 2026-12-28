---
repo: "fishloa/rust-broadcast"
name: "rust-broadcast"
description: "Spec-grounded Rust crates for DVB and IP broadcast protocols — SI, T2-MI, BBFRAME, MPEG-TS, SCTE-35, MXF, RIST, SRT, WHIP/WHEP. Cited to spec, round-trip tested, no_std capable."
readmeQualityOk: true
url: "https://github.com/fishloa/rust-broadcast"
homepage: "https://fishloa.github.io/rust-broadcast/"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
stars: 15
forks: 2
openIssues: 12
closedIssues: 3192
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-06-01T10:17:29Z"
lastCommitAt: "2026-12-28T13:55:42Z"
lastReleaseAt: "2026-08-14T15:54:54Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 54
maintainers: ["fishloa"]
openGraphImageUrl: "https://opengraph.githubassets.com/00abcf2fb8c987f7b494166a8914945f78af3bfc437c8f6631df5eaaf8eff079/fishloa/rust-broadcast"
---

# rust-broadcast

Rust libraries and programs for television and streaming media. They read,
check, convert, send and receive the formats and protocols that broadcasters,
IP cameras and web players use: DVB and MPEG transport streams, MP4, HLS, DASH,
RTSP, SRT, RTMP, WebRTC and more. They do not decode or encode pictures and
sound.

**[Protocols: which clients and servers there are](https://github.com/fishloa/rust-broadcast/blob/HEAD/docs/PROTOCOLS.md)** ·
**[What to use for which task](https://github.com/fishloa/rust-broadcast/blob/HEAD/docs/WHAT-TO-USE.md)** ·
**[Getting started as a library](https://github.com/fishloa/rust-broadcast/blob/HEAD/docs/GETTING-STARTED.md)**

MP4 boxes and DVB tables are not handed to you as bytes: they are Rust types
with named fields that you can read, change and write back. The pages list
[every MP4 box](https://github.com/fishloa/rust-broadcast/blob/HEAD/isobmff/docs/BOXES.md),
[every DVB table](https://github.com/fishloa/rust-broadcast/blob/HEAD/dvb-si/docs/TABLES.md) and
[every DVB descriptor](https://github.com/fishloa/rust-broadcast/blob/HEAD/dvb-si/docs/DESCRIPTORS.md) with its fields.

---
repo: "nxvr443/Aetheria"
name: "Aetheria"
description: "Stealth QUIC proxy & tunnel with RFC 7983 WebRTC (STUN/DTLS 1.2/SRTP) wire framing and active-probe defense."
readmeQualityOk: true
url: "https://github.com/nxvr443/Aetheria"
language: "Go"
languages: ["Go"]
languagePcts: [94]
topics: ["anti-dpi", "censorship-bypass", "dtls", "golang", "hysteria2", "network-tunnel", "proxy", "quic", "srtp", "stun"]
stars: 35
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 6
createdAt: "2026-11-18T16:59:04Z"
lastCommitAt: "2026-12-27T10:37:38Z"
lastReleaseAt: "2026-12-27T10:38:38Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 79
undervaluedScore: 20
maintainers: ["nxvr443"]
openGraphImageUrl: "https://opengraph.githubassets.com/1a9a48f1b3dbead649c24d06760033f9435e6ce5943482dc3e5113d58f9129d3/nxvr443/Aetheria"
---

QUIC proxy fork of Hysteria 2 with an RFC 7983 WebRTC (STUN / DTLS 1.2 / SRTP) transport layer.

---

## Overview

**Aetheria** is a fork of Hysteria 2 that wraps QUIC traffic in an RFC 7983 WebRTC framing layer (STUN, DTLS 1.2 via `pion/dtls/v3`, and SRTP `AEAD_AES_128_GCM`). It is aimed at networks where plain HTTP/3 over UDP/443 is blocked, actively probed, or throttled, and at lossy mobile links (LTE/5G).

Instead of sending raw QUIC packets on port 443, the server and client multiplex STUN, DTLS 1.2, and SRTP RTP packets (tagged as VP8 PT 96 / Opus PT 111) on VoIP-style UDP ports (`3478`, `19302`, or a configured range). Inside SRTP runs standard Hysteria 2 over QUIC/HTTP/3.

See [PROTOCOL.md](https://github.com/nxvr443/Aetheria/blob/HEAD/PROTOCOL.md) for the wire format, rate limits, and trust boundary notes.

---

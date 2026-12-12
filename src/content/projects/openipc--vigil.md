---
repo: "OpenIPC/vigil"
name: "vigil"
description: "Open DVR/NVR application for cheap recorder hardware on OpenIPC: one hardware-agnostic code base for HiSilicon, Rockchip and more"
readmeQualityOk: true
url: "https://github.com/OpenIPC/vigil"
language: "C"
languages: ["C"]
languagePcts: [87]
stars: 7
forks: 2
openIssues: 4
closedIssues: 7
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2026-10-17T19:14:16Z"
lastCommitAt: "2026-12-12T18:53:50Z"
status: "newborn"
tags: ["hidden_gem", "funded"]
healthScore: 92
undervaluedScore: 51
maintainers: ["dimerr", "openipc-ai", "widgetii"]
openGraphImageUrl: "https://opengraph.githubassets.com/3b3b7bf81169e7d92351def5f5249cdb1349173c62fe778e10f504d11b204df6/OpenIPC/vigil"
fundingLinks: ["OPEN_COLLECTIVE:https://opencollective.com/openipc"]
---

# vigil

Open-source DVR/NVR software for cheap recorder hardware running
[OpenIPC](https://openipc.org). It shows cameras on HDMI with a
mouse and keyboard UI and records their streams to disk. One code base
runs on HiSilicon, Rockchip, SigmaStar and Novatek boards and on x86 boxes with Intel
graphics; plain Linux / cloud hosts are part of the design.

- **Network cameras** over RTSP, Xiongmai NETIP (DVRIP) or Dahua's own
  protocol (TCP 37777), H.264 and
  H.265. They are recorded without re-encoding on every platform, and
  decoded in hardware for display where the board has a decoder and a
  display (see the table below). Multi-window views show the cameras'
  sub-streams (an RTSP camera's `sub_path`, derived for NETIP and Dahua), full screen the main stream;
  recording always takes the main stream.
- **Local analog inputs** on DVR boards: shown, then encoded in hardware
  for recording.
- **Recording** into segments that play on their own, with a free-space
  reserve: the oldest recordings are deleted when the disk fills up.

---
repo: "clintcan/macrdp"
name: "macrdp"
description: "A native RDP server for macOS, written in Rust on top of IronRDP."
readmeQualityOk: true
url: "https://github.com/clintcan/macrdp"
language: "Rust"
languages: ["Rust"]
languagePcts: [84]
stars: 123
forks: 39
openIssues: 3
closedIssues: 27
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-05-13T23:47:08Z"
lastCommitAt: "2026-12-17T10:23:02Z"
lastReleaseAt: "2026-05-19T21:59:58Z"
status: "thriving"
tags: ["needs_contributors", "funded"]
healthScore: 97
undervaluedScore: 35
maintainers: ["clintcan", "rophy", "antonmos"]
openGraphImageUrl: "https://opengraph.githubassets.com/73a078a8942ecf49822bc91d891045ad87b7ebd229e0db39149f3b1d24058a15/clintcan/macrdp"
fundingLinks: ["KO_FI:https://ko-fi.com/clintcan"]
discussionCount: 1
---

# macrdp

A native RDP server for macOS, written in Rust on top of [IronRDP]. Connect from `mstsc`, the Windows App / Microsoft Remote Desktop, or FreeRDP and drive your Mac — authenticated against your local Mac account (NLA/CredSSP, TLS). What you get:

- **Desktop:** H.264 video (hardware-encoded, on by default, with optional adaptive bitrate) or legacy bitmaps; keyboard (non-US layouts auto-detected) and mouse with the real cursor shape; the session follows your client's resolution.
- **Clipboard & files:** text, images and rich text both ways; copy files and folders between Mac and Windows.
- **Audio:** Mac audio to the client; the client's microphone as a real Mac input device *(experimental)*.
- **Devices from the client:** drives mounted in Finder (read-write), smart cards for macOS apps, the webcam as a real Mac camera, and USB devices *(experimental)*.
- **Headless:** serve a virtual display so the Mac needs no monitor, with the physical screen blanked while you're connected.

This is the macOS equivalent of `xrdp`. Not a client, not a VNC bridge.

---
repo: "Touseefelahi/GigeVision"
name: "GigeVision"
description: "Simple GigeVision implementation, GVSP, GVCP protocol implemented"
readmeQualityOk: true
url: "https://github.com/Touseefelahi/GigeVision"
language: "C#"
languages: ["C#"]
languagePcts: [100]
topics: ["genicam", "gige", "gige-camera", "gige-vision", "gigevision"]
stars: 168
forks: 52
openIssues: 12
closedIssues: 45
watchers: 4
contributors: 10
recentReleases: 0
createdAt: "2019-12-29T14:37:14Z"
lastCommitAt: "2026-12-16T09:09:51Z"
lastReleaseAt: "2026-04-26T07:22:54Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 95
undervaluedScore: 34
maintainers: ["Touseefelahi", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/2de224c41cf97fb0c140ef69faccd59d616388c967d44934f1419b3e21d890fe/Touseefelahi/GigeVision"
discussionCount: 0
---

# GigeVision

A GigE Vision library for .NET, written in plain C# with no vendor SDK. It finds cameras on the network,
reads and writes their registers and GenICam features, and receives the image stream.

- **GVCP** (control): discovery, ForceIP, read and write registers and memory, control and heartbeat.
  Replies are matched by acknowledge id, lost commands are retried, and PENDING_ACK is handled.
- **GVSP** (streaming): standard and extended ids (64 bit block ids), packets out of order, packet resend,
  a large socket buffer, and frames delivered on their own thread so a slow handler does not make the receiver lose packets.
- **GenICam**: reads the camera XML and gives you every feature (integer, float, enumeration, command, string, boolean).
- **PixelConverter**: mono, Bayer, packed 10/12 bit, RGB and YUV to BGRA for display.
- Optional packages for OpenCV (Emgu CV), Avalonia and WPF.

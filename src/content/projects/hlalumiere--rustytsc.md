---
repo: "HLalumiere/rustytsc"
name: "rustytsc"
description: "Wayland-native RDP client for Linux, made to match (and exceed!) mstsc: a connection manager with groups, tabs and an encrypted store, GPU rendering and H.264, sharp at any scale, multi-monitor, RemoteApp."
readmeQualityOk: true
url: "https://github.com/HLalumiere/rustytsc"
language: "Rust"
languages: ["Rust"]
languagePcts: [72]
topics: ["freerdp", "gtk4", "libadwaita", "linux", "rdp", "remote-desktop", "rust", "wayland"]
stars: 10
forks: 1
openIssues: 1
closedIssues: 28
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-11-29T08:38:48Z"
lastCommitAt: "2026-12-21T14:43:49Z"
lastReleaseAt: "2026-12-19T05:41:36Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 59
maintainers: ["HLalumiere"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1476418337/29628980-0953-42fd-8d10-e0c0a38c25ba"
discussionCount: 1
---

# rustytsc

A Wayland-native Remote Desktop (RDP) client for Linux. The name is a nod to Windows'
`mstsc.exe`, with every feature that can work on Linux. It is written in Rust on top 
of [FreeRDP 3](https://github.com/FreeRDP/FreeRDP).

A one-minute tour, from mstsc's dialog to the connection manager, sessions in tabs and RemoteApp:

https://github.com/user-attachments/assets/fb202fca-97b4-4d3e-b44f-2399590167fa

everything around them is rustytsc as it runs.</sub>

- **A connection manager for many servers:**
  - connections in groups and subgroups, with settings inherited down the groups;
  - a search, drag and drop, and sessions in tabs or windows of their own;
  - everything kept in one encrypted file (AES-256-GCM), unlocked by your desktop keyring
    or a password;
  - imported from folders of `.rdp` files, and exported with a password.
- **Drawn on the GPU:**
  - the graphics pipeline runs in OpenGL ES;
  - H.264 video is decoded by NVDEC or VA-API, with a software fallback;
  - full screen video takes about 12% of one CPU core, against 47% with FreeRDP's own
    drawing.

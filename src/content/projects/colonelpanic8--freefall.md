---
repo: "colonelpanic8/freefall"
name: "freefall"
description: "Unofficial native Rust client for OpenAI Skydive — Linux (Wayland/X11) & Android with WebRTC, click-through ink overlays, floating bar and voice input."
readmeQualityOk: true
url: "https://github.com/colonelpanic8/freefall"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["computer-use", "hyprland", "linux", "nixos", "openai", "rust", "skydive", "sway", "wayland", "webrtc"]
stars: 26
forks: 8
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 7
recentReleases: 6
createdAt: "2026-12-15T03:47:52Z"
lastCommitAt: "2026-12-16T02:14:07Z"
lastReleaseAt: "2026-12-16T02:00:01Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 52
maintainers: ["colonelpanic8", "Vantrongs", "mansur54321"]
openGraphImageUrl: "https://opengraph.githubassets.com/b6ecc60f42b3e3dff05e67b767ac4aeb818785081b867c279edda62be16c8ac0/colonelpanic8/freefall"
---

# <picture><source media="(prefers-color-scheme: dark)" srcset="src/brand/wordmark-dark.svg"><img src="https://raw.githubusercontent.com/colonelpanic8/freefall/HEAD/src/brand/wordmark.svg" width="234" alt="Freefall"></picture>

**freefall** is a native Rust client that connects a Linux, Windows, or Android device directly to **OpenAI Skydive's WebRTC wire protocol (`/realtime/sd`)**, rather than wrapping a screenshot API. It streams H.264 video and Opus audio over WebRTC, receives commands on the pre-negotiated SCTP data channel, renders transparent click-through ink annotations on your desktop without stealing keyboard focus, and executes keyboard, pointer, and launcher actions. Ask a question by voice or text and it can highlight a control, draw an explanation on screen, or operate apps directly.

> **Disclaimer:** This is an unofficial client for an undocumented service. You need a signed-in Codex account with Skydive access. Live sessions stream screen video to the service, can interact with windows and signed-in apps, and consume account usage. Close sensitive windows before connecting.

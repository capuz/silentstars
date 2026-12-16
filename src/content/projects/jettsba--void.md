---
repo: "jettsba/void"
name: "void"
description: "an ephemeral, peer-to-peer voice chat with no accounts and no history."
readmeQualityOk: true
url: "https://github.com/jettsba/void"
homepage: "https://void-room.space/en"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [63]
topics: ["desktop-app", "discord-alternative", "end-to-end-encryption", "ephemeral", "no-signup", "p2p", "privacy", "screen-sharing", "tauri", "vanilla-js"]
stars: 17
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2026-02-13T16:33:35Z"
lastCommitAt: "2026-12-16T01:08:21Z"
lastReleaseAt: "2026-12-13T02:10:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 66
undervaluedScore: 49
maintainers: ["jettsba"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1157280588/cd31ee85-9378-42b8-93e3-7ed78a5e8352"
---

void is a voice chat for small groups. open a room, send the link, talk. voice, video, chat and files travel straight between your devices over WebRTC. the server only introduces you to each other and never sees a single packet of the call.

when the last person leaves, the room is gone. there is no database for it to stay in.

## highlights

- **nothing to sign up for.** pick a nickname, share a five-character code. works in any modern browser, with native apps for windows and macos.
- **direct and encrypted.** a full-mesh P2P call with DTLS-SRTP, up to 10 people. when a network blocks the direct path, a TURN relay forwards packets it can't decrypt.
- **verifiable, not promised.** every room shows a five-symbol security code derived from everyone's keys. if all of you see the same symbols, nobody is in the middle, the server included.
- **everything a call needs.** cameras, screen sharing up to 1080p60 with system audio, chat with replies, files up to 100 MB, on-device noise suppression (RNNoise).
- **friends without accounts.** your identity is a key on your device. the server matches anonymous tokens to show who's online and never learns who is friends with whom.

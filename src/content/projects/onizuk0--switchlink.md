---
repo: "Onizuk0/switchlink"
name: "switchlink"
description: "SwitchLink is a Nintendo Switch homebrew app for native Steam Remote Play, featuring hardware-accelerated HEVC decoding, low-latency streaming, and advanced GPU upscaling."
readmeQualityOk: true
url: "https://github.com/Onizuk0/switchlink"
language: "C++"
languages: ["C++", "C"]
languagePcts: [67, 30]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-08T16:50:04Z"
lastCommitAt: "2026-12-29T13:38:35Z"
lastReleaseAt: "2026-12-22T21:26:54Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 33
maintainers: ["Onizuk0"]
openGraphImageUrl: "https://opengraph.githubassets.com/54b16e91c09ad94cd85226060bd2ed0de5a0b3542a6146ee29fe44652af222af/Onizuk0/switchlink"
---

> **Heads-up:** SwitchLink is vibe-coded with AI assistance, **but tested manually on real Nintendo Switch hardware**. Every build also runs **automated host tests**.

---

## Playing away from home with Bridge

**Bridge is in alpha.** Install `v1.7.0-alpha` from [Releases](https://github.com/Onizuk0/switchlink/blob/HEAD/../../releases) on Switch. The updater in older versions only finds stable releases. For local play, Steam alone is enough.

1. Start a Steam Remote Play session at home first. On the same PC, open [SwitchLink Bridge](https://github.com/Onizuk0/switchlink_bridge/releases) and request a pairing code.
2. On Switch, go to **Settings → Network & PC → Bridge → Connect a PC**. Read the warning, select the PC with **L/R** and choose **Pair**. Enter all 32 characters in order without spaces.
3. Leave Steam and Bridge running and the PC awake. Start the game normally. SwitchLink tries LAN first, then a direct UDP connection. Strict NAT or blocked UDP can prevent remote play.

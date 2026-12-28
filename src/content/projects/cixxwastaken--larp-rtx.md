---
repo: "cixxwastaken/larp-rtx"
name: "larp-rtx"
description: "Built for two things: running on as much hardware as possible and real gains in rendered frames. NVIDIA RTX tested, AMD RDNA 2+ and Linux experimental, 8 GB cards supported. Comes with a launcher, an installer, in-app updates and a News tab."
readmeQualityOk: true
url: "https://github.com/cixxwastaken/larp-rtx"
homepage: "https://git.gtahub.st/github/cixxwastaken--larp-rtx"
language: "HLSL"
languages: ["HLSL", "Rust"]
languagePcts: [73, 25]
stars: 17
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 269
recentReleases: 10
createdAt: "2026-12-11T10:00:50Z"
lastCommitAt: "2026-12-21T20:30:30Z"
lastReleaseAt: "2026-12-21T20:47:43Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 77
undervaluedScore: 50
maintainers: ["cixxwastaken", "vanya890", "Yahiake"]
openGraphImageUrl: "https://opengraph.githubassets.com/161afe0d4942c528d7274aec472d6d91ca4cde3f31dc1c80d6dad576c6378b95/cixxwastaken/larp-rtx"
discussionCount: 5
promoted: true
postedAt: "2026-12-16T01:15:25.487Z"
---

# LarpRTX

**LarpRTX** (`larp-rtx`) is a fork of LarpCity's `larp`, the
compatibility layer that runs an Xbox Series title natively on Windows from files you supply. It
is tuned for one target: **NVIDIA RTX cards with ray tracing on**, and its goal is hardware
compatibility and real performance gains.

- It is **not an official LarpCity build**. Please report its problems here, not to LarpCity.
- **This repository contains no game files, code or assets.** You need your own copy of the
  game. It is not affiliated with or endorsed by the game's developer or publisher.
- GPL-3.0-or-later, like LarpCity. See [LICENSE](https://github.com/cixxwastaken/larp-rtx/blob/HEAD/LICENSE).

[FORK.md](https://github.com/cixxwastaken/larp-rtx/blob/HEAD/FORK.md) lists every difference from LarpCity, change by change.

---

## Raw performance, not generated frames

LarpRTX has **no frame generation**, and won't have it in future versions either. No DLSS frame
generation, FSR frame generation, DittoSR or MVFG generators, no Streamline, no MFG Unlocker
loader, and no option for any of them in the `F10` menu.

Why:

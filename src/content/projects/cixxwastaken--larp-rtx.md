---
repo: "cixxwastaken/larp-rtx"
name: "larp-rtx"
description: "Personal fork of LarpCity for NVIDIA RTX with ray tracing: adds the mesh-shader stale-data fix (#2811), keeps loose memory windows clear of GPU-owned buffers (#392 + review fixes), and makes the LARP_HOST_FLOAT min/max shortcut exact. See FORK.md."
readmeQualityOk: true
url: "https://github.com/cixxwastaken/larp-rtx"
homepage: "https://git.gtahub.st/github/cixxwastaken--larp-rtx"
language: "HLSL"
languages: ["HLSL", "Rust"]
languagePcts: [71, 27]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 272
recentReleases: 6
createdAt: "2026-12-11T10:00:50Z"
lastCommitAt: "2026-12-14T19:22:09Z"
lastReleaseAt: "2026-12-14T19:40:51Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 57
maintainers: ["vanya890", "cixxwastaken", "ExzoTikStyle"]
openGraphImageUrl: "https://opengraph.githubassets.com/49eef665b203772f3505ebcc9390c79c4c6ab99acba573a27479a37f21351ba1/cixxwastaken/larp-rtx"
discussionCount: 5
promoted: true
postedAt: "2026-12-16T01:15:25.487Z"
---

# LarpRTX

**LarpRTX** (`larp-rtx`) is a fork of [LarpCity's `larp`](https://github.com/larpcity/larp), the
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

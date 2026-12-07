---
repo: "ApfelTeeSaft/FortniteGame"
name: "FortniteGame"
description: "AI Powered Fortnite 2.5.0 Decompilation"
readmeQualityOk: true
url: "https://github.com/ApfelTeeSaft/FortniteGame"
language: "C++"
languages: ["C++"]
languagePcts: [98]
stars: 12
forks: 2
openIssues: 2
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-11-17T13:38:46Z"
lastCommitAt: "2026-12-07T14:03:16Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 35
maintainers: ["ApfelTeeSaft", "GDBOI101"]
openGraphImageUrl: "https://opengraph.githubassets.com/cce28b4bba2fa7ce606aae5b954a36dc2f306ead322573aae5820a6b12003f1a/ApfelTeeSaft/FortniteGame"
---

# Fortnite 2.5 (Win64) decompilation

Evidence-driven reconstruction of the Fortnite 2.5 Windows client
(`++Fortnite+Release-2.5-CL-3889387`), aimed at function-level byte matching with
the original MSVC 19.00.24215 toolchain. Later stages cover a dedicated-server
target, UE4.20 integration, and recovery of the Unreal project.

*Text alternative: 60,309 of 157,719 identified functions (primary `.pdata` entries, 38.24 %) match the
original bytes exactly. Function bodies in the shipping executable are encrypted on disk, so
bodies are compared with a locally validated decrypted image of the same build. A relocation
counts only when resolved from independent evidence or corroborated by a different matched
function.*

**Stage:** 1 of 4 (exact-match client decompilation). See [docs/STATUS.md](https://github.com/ApfelTeeSaft/FortniteGame/blob/HEAD/docs/STATUS.md).
For building and verification see [docs/BUILDING.md](https://github.com/ApfelTeeSaft/FortniteGame/blob/HEAD/docs/BUILDING.md); method and
limitations are in [docs/REVERSE_ENGINEERING.md](https://github.com/ApfelTeeSaft/FortniteGame/blob/HEAD/docs/REVERSE_ENGINEERING.md).

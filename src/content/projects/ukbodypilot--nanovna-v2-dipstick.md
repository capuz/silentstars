---
repo: "ukbodypilot/NanoVNA-V2-DipStick"
name: "NanoVNA-V2-DipStick"
description: "DipStick antenna-analyzer firmware ported to the NanoVNA V2_2 / Zeenko SAA-2N (4\", ST7796), on the open NanoVNA V2 firmware"
readmeQualityOk: true
url: "https://github.com/ukbodypilot/NanoVNA-V2-DipStick"
language: "C"
languages: ["C", "C++", "Jupyter Notebook"]
languagePcts: [42, 31, 22]
topics: ["antenna-analyzer", "firmware", "ham-radio", "nanovna", "nanovna-v2", "dipstick"]
stars: 12
forks: 1
openIssues: 5
closedIssues: 1
watchers: 1
contributors: 10
recentReleases: 8
createdAt: "2026-12-09T04:00:55Z"
lastCommitAt: "2026-12-12T18:46:41Z"
lastReleaseAt: "2026-12-12T18:38:36Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 63
undervaluedScore: 30
maintainers: ["ukbodypilot"]
openGraphImageUrl: "https://opengraph.githubassets.com/6de91645dc2e64d264269c634419adb11bbe8c60966ce05d99059761c469c2b8/ukbodypilot/NanoVNA-V2-DipStick"
---

# DipStick for the NanoVNA V2_2 (Zeenko SAA-2N)

Turn a 4" NanoVNA V2_2, such as the Zeenko **SAA-2N**, into an easy handheld
antenna analyzer: pick a band, read the SWR. Calibration walks you through it,
one part at a time.

This is a port of **[DipStick](https://github.com/HamRadioDude/NanoVNA-DipStick)**
by HamRadioDude ("Dude Tested"), which was written for the NanoVNA-H4. DipStick's
screens and antenna tools are unchanged. Underneath, they now run on the open
**[NanoVNA V2 firmware](https://github.com/nanovna-v2/NanoVNA2-firmware)**
instead of NanoVNA-D, so they work on V2 hardware, which the original doesn't
support. Everything this port builds on is listed under [Credits](#credits).

> **This is an unofficial port.** Please don't send bugs in this port to
> HamRadioDude or the NanoVNA V2 developers: open an issue
> [here](https://github.com/ukbodypilot/NanoVNA-V2-DipStick/blob/HEAD/../../issues) instead. If DipStick is useful to you, thank its author
> through the links on its About screen.

---
repo: "nathanialf/ico"
name: "ico"
description: "Decompilation of ICO (PS2)"
readmeQualityOk: true
url: "https://github.com/nathanialf/ico"
homepage: "https://nathanialf.github.io/ico/"
language: "C"
languages: ["C"]
languagePcts: [93]
topics: ["decompilation"]
stars: 63
forks: 3
openIssues: 1
closedIssues: 4
watchers: 5
contributors: 1
recentReleases: 10
createdAt: "2026-05-06T06:18:48Z"
lastCommitAt: "2026-12-29T10:29:35Z"
lastReleaseAt: "2026-10-24T02:51:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 81
undervaluedScore: 45
maintainers: ["nathanialf"]
openGraphImageUrl: "https://opengraph.githubassets.com/99af14a90de1e5d144b772f730164bbc96c597bf04ce422ab2c3b2ca86d394b7/nathanialf/ico"
---

# ico

A source tree for the PlayStation 2 game **ICO** (Sony Computer Entertainment,
2001) that rebuilds the boot ELF of six retail discs, the PAL one,
SCES-50760 (`SCES_507.60`), the Japanese one, SCPS-11003 (`SCPS_110.03`;
`SYSTEM.CNF` reads `VER = 1.02`, `VMODE = NTSC`), the Korean one,
SCPS-56001 (`SCPS_560.01`; `VER = 1.00`, `VMODE = NTSC`), the Asian
(Traditional Chinese) one, SCPS-55001 (`SCPS_550.01`; `VER = 1.02`,
`VMODE = NTSC`), the mainland China one, SCCS-40005 (`SCCS_400.05`;
`VER = 1.03`, `VMODE = NTSC`), and the USA one,
SLUS-20218 (`SCUS_971.13`; `VER = 1.00`, `VMODE = NTSC`), of the August 6,
2001 prototype disc (`SCUS_971.13`; `VER = 1.00`, `VMODE = NTSC`), and of
the June 26, 2001 demo on the Official U.S. PlayStation Magazine demo disc 49
(SCUS-97158; the demo's own ELF `CUS97113/SCPS_000.00`, which the disc's
menu starts; `VER = 1.00`, `VMODE = NTSC`), with the toolchain the game was
built with. `VERSION=pal`, `VERSION=jpn`, `VERSION=kor`, `VERSION=cn`,
`VERSION=chn`, `VERSION=ntsc`, `VERSION=aug6` or `VERSION=jun26` picks the
target.

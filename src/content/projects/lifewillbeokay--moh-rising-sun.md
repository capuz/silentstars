---
repo: "lifewillbeokay/moh-rising-sun"
name: "moh-rising-sun"
description: "Matching decompilation of Medal of Honor: Rising Sun (GameCube, USA / GR8E69). AI-assisted contributors welcome."
readmeQualityOk: true
url: "https://github.com/lifewillbeokay/moh-rising-sun"
language: "C++"
languages: ["C++", "C"]
languagePcts: [58, 22]
topics: ["decompilation", "gamecube", "medal-of-honor", "reverse-engineering"]
stars: 12
forks: 2
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-10-03T20:41:04Z"
lastCommitAt: "2026-12-25T03:56:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 51
maintainers: ["lifewillbeokay", "kyleckroeger"]
openGraphImageUrl: "https://opengraph.githubassets.com/d109fec0de2f6b6adf799f6cba0e1fde3790a6ca3bf7af3838fbf3d180fb18f4/lifewillbeokay/moh-rising-sun"
---

# Medal of Honor: Rising Sun

**A matching decompilation of the US GameCube release of Medal of Honor: Rising Sun.**
Both discs share [the same executable](https://github.com/lifewillbeokay/moh-rising-sun/blob/HEAD/docs/initial-audit.md#disc-comparison),
`MOH3RDVD.ELF`. We’ve reconstructed its code in C, C++ and PowerPC assembly.

[Local setup](#local-setup) · [OpenDecomp](https://opendecomp.com/lifewillbeokay/moh-rising-sun) · [Documentation](https://github.com/lifewillbeokay/moh-rising-sun/blob/HEAD/docs/README.md) · [Contributing](#contributing)

## Local setup

You’ll need **Python 3.9+** on macOS (Apple silicon with Rosetta) or Linux
(x86-64, including WSL2) and your own **US GameCube Disc 1** image
(`GR8E69`, revision 0). Use an [uncompressed NKit v01 image](https://github.com/lifewillbeokay/moh-rising-sun/blob/HEAD/docs/Build.md#check-the-input).

Clone the repository and replace the example path with your Disc 1 image.

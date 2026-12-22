---
repo: "itouchdennis/scpt-nx"
name: "scpt-nx"
description: "Splinter Cell Pandora Tomorrow (Xbox) Recomp for Nintendo Switch"
readmeQualityOk: true
url: "https://github.com/itouchdennis/scpt-nx"
language: "C++"
languages: ["C++"]
languagePcts: [97]
stars: 8
forks: 0
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-20T13:21:34Z"
lastCommitAt: "2026-12-22T20:09:02Z"
lastReleaseAt: "2026-12-22T13:49:21Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 78
undervaluedScore: 52
maintainers: ["itouchdennis"]
openGraphImageUrl: "https://opengraph.githubassets.com/78cf0faf84dce74e35dfbdec237f9b8f487eb1ae645071fb76e47d19953b695d/itouchdennis/scpt-nx"
---

# scpt-nx: Splinter Cell: Pandora Tomorrow for the Nintendo Switch
An experimental, unofficial Nintendo Switch (homebrew, libnx) port of the original Xbox version of Splinter Cell:
Pandora Tomorrow, as a static recompilation. It renders through Vulkan on mesa-switch's NVK and runs on Linux as well,
which serves as its test bed.

It starts from [scct-nx](https://github.com/itouchdennis/scct-nx) (Chaos Theory), which starts from
[scda-nx](https://github.com/itouchdennis/scda-nx) (Double Agent). The recompiler, the Xbox kernel and XDK
reimplementation, the Vulkan renderer on NVK and the Switch layer all come from there. Pandora Tomorrow was built with
an older Xbox SDK (XDK 1.0.5788, the other two 1.0.5849), so its XDK functions were found anew: by the XDK's own
`.XTLID` table, masked signatures with their neighbours, the call graph and instruction similarity against the other
two games. [PORTING_GUIDE.md](https://github.com/itouchdennis/scpt-nx/blob/HEAD/PORTING_GUIDE.md) describes what a port takes and the checklist it follows.

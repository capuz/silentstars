---
repo: "ploppable-llama/SimCity4-Decomp"
name: "SimCity4-Decomp"
description: "A byte-identical decompilation of SimCity 4. Unaffiliated with Electronic Arts, trademarks and copyright remain with their owners. Go buy the game."
readmeQualityOk: true
url: "https://github.com/ploppable-llama/SimCity4-Decomp"
language: "C++"
languages: ["C++"]
languagePcts: [88]
stars: 12
forks: 2
openIssues: 1
closedIssues: 6
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-12-03T07:33:54Z"
lastCommitAt: "2026-12-22T08:56:21Z"
lastReleaseAt: "2026-12-03T07:38:31Z"
status: "thriving"
tags: []
healthScore: 97
undervaluedScore: 51
maintainers: ["ploppable-llama", "noratheexplora"]
openGraphImageUrl: "https://opengraph.githubassets.com/b2f1f8573084ee4c7edf60919cc83c10f75f4aaa798e792ccca7e526eb3806ea/ploppable-llama/SimCity4-Decomp"
discussionCount: 1
---

# SimCity 4 decompilation

This project rebuilds `SimCity 4.exe` (version 1.1.641) byte-identically from
decompiled C and C++ source. Every function is rewritten by hand (or by an
agent) until the original compiler, Visual C++ .NET 2003 with the game's
flags, emits the exact bytes of the shipped executable. Then the function is
integrated into the source tree, and the whole executable is rebuilt and
compared after every integration. The repository holds the sources, the
toolchain, and the progress data that the numbers below come from.

## Progress

|  | Bytes | Share | Functions |
| --- | ---: | ---: | ---: |
| **Game code integrated** | 2,497.5 KB of 4,328.3 KB | **57.70%** | 17,502 of 19,560 |
| Game code near or better | 3,324.4 KB | 76.81% | 18,680 |
| Whole executable integrated | 3,905.6 KB of 6,449.9 KB | 60.55% | 32,040 of 35,645 |

"Integrated" counts functions merged into the source tree plus 17.8 KB of exact matches waiting to be merged. "Near" means the rebuilt bytes differ only slightly from the original.

---
repo: "ploppable-llama/SimCity4-Decomp"
name: "SimCity4-Decomp"
description: "A byte-identical decompilation of SimCity 4. Unaffiliated with Electronic Arts, trademarks and copyright remain with their owners. Go buy the game."
readmeQualityOk: true
url: "https://github.com/ploppable-llama/SimCity4-Decomp"
language: "C++"
languages: ["C++"]
languagePcts: [89]
stars: 15
forks: 3
openIssues: 3
closedIssues: 6
watchers: 1
contributors: 4
recentReleases: 1
createdAt: "2026-12-03T07:33:54Z"
lastCommitAt: "2026-12-26T21:37:35Z"
lastReleaseAt: "2026-12-03T07:38:31Z"
status: "thriving"
tags: []
healthScore: 93
undervaluedScore: 46
maintainers: ["ploppable-llama", "noratheexplora", "alfrothull"]
openGraphImageUrl: "https://opengraph.githubassets.com/d5f2ab226c51b35aa9966d82f788e5651d3275385c2df8cc6d2cfe78652df53e/ploppable-llama/SimCity4-Decomp"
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
| **Game code integrated** | 3,016.0 KB of 4,328.3 KB | **69.68%** | 18,104 of 19,562 |
| Game code near or better | 3,717.8 KB | 85.90% | 18,993 |
| Whole executable integrated | 4,507.3 KB of 6,449.9 KB | 69.88% | 32,895 of 35,647 |

"Integrated" counts functions merged into the source tree plus 34.2 KB of exact matches waiting to be merged. "Near" means the rebuilt bytes differ only slightly from the original.

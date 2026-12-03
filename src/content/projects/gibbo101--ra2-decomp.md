---
repo: "gibbo101/ra2-decomp"
name: "ra2-decomp"
description: "Matching decompilation of Red Alert 2: Yuri's Revenge (gamemd.exe 1.001). Not affiliated with EA."
readmeQualityOk: true
url: "https://github.com/gibbo101/ra2-decomp"
language: "C++"
languages: ["C++"]
languagePcts: [84]
topics: ["command-and-conquer", "decompilation", "matching-decompilation", "msvc6", "red-alert-2", "reverse-engineering", "yuris-revenge"]
stars: 29
forks: 8
openIssues: 4
closedIssues: 2
watchers: 0
contributors: 7
recentReleases: 1
createdAt: "2026-10-11T13:26:41Z"
lastCommitAt: "2026-12-03T02:49:23Z"
lastReleaseAt: "2026-12-02T18:01:21Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 86
undervaluedScore: 38
maintainers: ["gibbo101", "dk8827"]
openGraphImageUrl: "https://opengraph.githubassets.com/6d00af12ceea0339408a5be4a5c6c9d7ed9d13202d95e012e1bb2f535585fcdb/gibbo101/ra2-decomp"
---

# ra2-decomp

A matching decompilation of *Command & Conquer: Red Alert 2 – Yuri's Revenge*
(`gamemd.exe` 1.001): C++ source that the original compiler builds back into the shipped
executable, function by function.

**Made with AI assistance.** Functions are matched by AI agents (Claude) working in batches
under human direction. That does not loosen what counts as a match: a function counts only
when the checker shows its compiled bytes equal the original's, and stand-ins such as casts
over real objects or hard-coded addresses are rejected however well they score.
`docs/AGENTS.md` holds the rules the agents follow and every lesson learned. Pull requests
from people are just as welcome and go through the same checker and rules (`CONTRIBUTING.md`).

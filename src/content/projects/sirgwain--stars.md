---
repo: "sirgwain/stars"
name: "stars"
description: "Stars! 4X game rebuilt from the decompiled source"
readmeQualityOk: true
url: "https://github.com/sirgwain/stars"
language: "C"
languages: ["C"]
languagePcts: [90]
stars: 10
forks: 3
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 3
createdAt: "2026-10-02T13:47:38Z"
lastCommitAt: "2026-12-29T17:06:24Z"
lastReleaseAt: "2026-10-03T17:22:18Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 95
undervaluedScore: 61
maintainers: ["sirgwain", "madebyjeffrey"]
openGraphImageUrl: "https://opengraph.githubassets.com/46e3165ae0351c59f4ca452c1beced0c8542021bb76b7beb0cc4956c9a1e212b/sirgwain/stars"
---

# Stars!

Stars! 4X game rebuilt from decompiled C sources using a custom [stars-asm](https://github.com/sirgwain/stars-asm/tree/main) win16 disassembler the decompiler.

The original 2.6jrc3 stars.exe included ~1MB of debug symbols with function names, variable names, symbol definitions, and even line numbers. The stars-asm project used that information to rebuild the Stars! source to be as close to the original as possible.

## Branches

- `2.6j` (tag `2.6jrc3`): the faithful reconstruction, original bugs
  included. It matches the original game turn for turn in the fixed-seed
  regression.
- `2.6j-linux`: maintenance branch from before the host split, bug fixes
  only. It fixes original bugs and replaces the Win16 shims with native code. It reads
  2.6j files and writes the same formats, marked as version 2.84 so that
  2.6j doesn't load them.
- `main`: the `2.6k-x64` line. The core, UI and host split lets the host
  (`stars-host`) run on Linux and macOS.

---
repo: "tangosdev/sm64ds-decomp"
name: "sm64ds-decomp"
description: "From-scratch, byte-matching decompilation of Super Mario 64 DS into C/C++, with a live progress atlas and matching tools."
readmeQualityOk: true
url: "https://github.com/tangosdev/sm64ds-decomp"
homepage: "https://tangos.dev"
language: "C++"
languages: ["C++", "Python", "C"]
languagePcts: [47, 32, 21]
topics: ["decomp", "decompilation", "matching-decompilation", "mwccarm", "nintendo-ds", "reverse-engineering", "sm64ds", "super-mario-64-ds", "ai", "claude-code"]
stars: 280
forks: 31
openIssues: 12
closedIssues: 220
watchers: 6
contributors: 22
recentReleases: 0
createdAt: "2026-06-14T00:45:48Z"
lastCommitAt: "2026-11-30T19:33:10Z"
status: "thriving"
tags: ["funded"]
healthScore: 99
undervaluedScore: 29
maintainers: ["lunavyqo", "andrewboudreau", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8bc338af55925db18981f6fe44da415fb2e9ab7ce3f961891790eae68dd53bce/tangosdev/sm64ds-decomp"
fundingLinks: ["GITHUB:https://github.com/tangosdev", "PATREON:https://patreon.com/the_tango"]
discussionCount: 1
---

# Super Mario 64 DS Decompilation

[discord]: https://discord.gg/YpReERF4e3
[discord-badge]: https://img.shields.io/discord/1520811338568569112?color=7289DA&logo=discord&logoColor=ffffff

> **Looking for the PC port?** [Download it here.](https://tangos.dev/downloads) Its source lives in [sm64ds-pc-port](https://github.com/tangosdev/sm64ds-pc-port).

A decompilation of Super Mario 64 DS

This repo holds source code and tooling. It contains no ROM and no Nintendo assets.
Everything here runs against a cartridge dump you supply yourself, which stays on your
machine and is git-ignored.

## Credits

A lot of people have put real time into this. Thank you to everyone in [CREDITS.md](https://github.com/tangosdev/sm64ds-decomp/blob/HEAD/CREDITS.md); [contributions.json](https://github.com/tangosdev/sm64ds-decomp/blob/HEAD/contributions.json) has live per-person match counts.

## Progress

```
MATCHED    ██████████████████████████████  100.0%   11,389 / 11,389 functions
           of which 107 are byte-exact assembly (hand-written in the original, not C)
LINKED     ██████████████████████████████  100.0%   11,388 / 11,388 functions
```

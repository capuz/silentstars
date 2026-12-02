---
repo: "eightmouse/KiraPatch"
name: "KiraPatch"
description: "A Shiny Odds patcher for Gen 3"
readmeQualityOk: true
url: "https://github.com/eightmouse/KiraPatch"
language: "Python"
languages: ["Python"]
languagePcts: [95]
topics: ["patcher", "pokemon", "pokemon-patcher", "shinyodds", "reverse-engineering", "gba-patcher", "gen3-pokemon", "pokemon-rom-hack", "shiny-hunting-tools"]
stars: 6
forks: 1
openIssues: 6
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-03-03T13:18:49Z"
lastCommitAt: "2026-12-02T09:25:02Z"
lastReleaseAt: "2026-03-10T06:55:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 20
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/4310fa91af7db5e0326606dfc67e145680bbe81b6a8004e21f3077d79bd61609/eightmouse/KiraPatch"
---

# KiraPatch

Higher shiny odds for Gen 3 Pokemon games, with real shinies instead of visual-only ones.

> **Important**
>
> **Current status:** the public `2.0.0` build works, but it still has rough edges depending on the game and encounter type: possible lag, freezes at aggressive odds, and shinies that are not always as clean as I want.
>
> For `2.0.0`, stick to `1/128` or `1/256`. Anything at `1/32` or below can freeze.
>
> I am now reworking how the patch hooks into the game so it is simpler, covers every encounter type the same way, and does not freeze at low odds. See [What's Next](#whats-next).

## Disclaimer
KiraPatch is for educational and archival use.

Use it only with ROMs you legally own and dump yourself. Patch clean ROMs only.

## What Is It?
KiraPatch is a patcher for Generation 3 Pokemon GBA games that raises shiny odds while keeping the game on its normal data-writing path.

Supported games:
- FireRed
- LeafGreen
- Ruby
- Sapphire
- Emerald

Supported clean USA/EU revisions are detected by CRC32 before patching. If the ROM is not a known clean match, patching is refused.

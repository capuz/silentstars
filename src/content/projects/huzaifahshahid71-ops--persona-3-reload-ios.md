---
repo: "huzaifahshahid71-ops/Persona-3-reload-iOS"
name: "Persona-3-reload-iOS"
description: "P3R"
readmeQualityOk: true
url: "https://github.com/huzaifahshahid71-ops/Persona-3-reload-iOS"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [70, 30]
stars: 11
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-12-12T20:05:54Z"
lastCommitAt: "2026-12-14T19:49:31Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 16
maintainers: ["huzaifahshahid71-ops"]
openGraphImageUrl: "https://opengraph.githubassets.com/599ff4aed11e6ecdd781eb947af2bf0b4f164f2dbfa9cefb67636d86b856c114/huzaifahshahid71-ops/Persona-3-reload-iOS"
---

# Persona 3 Reload — iOS (nxnative)

Runs the Switch 2 release of Persona 3 Reload (`040091C0232EE000`, update v262144) on iPhone through
[nxnative](https://github.com/seedds/nxnative), installed with LiveContainer / Strata. This repo holds only the port's
changes to nxnative, as a patch, plus helper tools. **No game files, keys or builds are here:** you need your own copy
of the game.

## Status

| Build | What changed | Result |
|---|---|---|
| P3R-V1 | Fix for Unreal's 62 GiB address-space reservation (`ue_region.py` learns the Switch 2 option name `SageVirtualAddressSpaceSize`) | Plays at a smooth 60 fps on iPhone |
| P3R-V8 | Top-corner keys show their actions (Shift, Recover, Log, Camera) with icons | Built |
| P3R-V7 | ZL / L3 / R3 / R restyled and mirrored in the top corners, menu button can be hidden (three-finger tap shows it), Texture memory 25 MB to 1500 MB | Built |
| P3R-V6 | New touch controls (white glass buttons with icons and labels, choose their color in Touch controls › Color), Persona-style ALL SETTINGS page, Texture detail setting and Texture memory down to 100 MB for 6 GB phones | Built |

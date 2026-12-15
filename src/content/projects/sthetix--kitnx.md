---
repo: "sthetix/KitNX"
name: "KitNX"
description: "An all-in-one bare-metal maintenance and recovery payload for Nintendo Switch."
readmeQualityOk: true
url: "https://github.com/sthetix/KitNX"
language: "C"
languages: ["C"]
languagePcts: [96]
stars: 28
forks: 1
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-07-25T10:52:16Z"
lastCommitAt: "2026-12-15T23:37:06Z"
lastReleaseAt: "2026-12-13T23:25:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 54
undervaluedScore: 13
maintainers: ["sthetix"]
openGraphImageUrl: "https://opengraph.githubassets.com/2df1aefe7edf79592984eb92b4e9fff7c3565dc98c679e9641dd52b12a77c9ff/sthetix/KitNX"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/sthetixofficial"]
---

# KitNX

**An all-in-one bare-metal maintenance and recovery payload for Nintendo Switch.**

KitNX combines commonly needed maintenance and recovery tools in one guided interface, avoiding the extra step of opening TegraExplorer and selecting a script.

## Features

### Network Tools

- Block Nintendo connectivity on sysMMC.
- Allow Nintendo connectivity on sysMMC.
- Display the current network and compatibility configuration.

### Compatibility Tools

- Apply the bundled Tinfoil-compatible Atmosphere `package3`.
- Back up and restore the original `package3` and boot logos.

### Maintenance and Recovery

- Remove the installed qlaunch theme override at `atmosphere/contents/0100000000001000`.
- Repair the downgrade state on SysMMC, emuMMC, or both by deriving BIS keys and removing `SYSTEM/save/8000000000000073`.

## Safety

KitNX separates SD-card maintenance from NAND operations:

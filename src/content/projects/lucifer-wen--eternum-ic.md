---
repo: "Lucifer-wen/Eternum-IC"
name: "Eternum-IC"
description: "A mod for the game Eternum"
readmeQualityOk: true
url: "https://github.com/Lucifer-wen/Eternum-IC"
language: "Ren'Py"
languages: ["Ren'Py"]
languagePcts: [98]
stars: 5
forks: 0
openIssues: 0
closedIssues: 3
watchers: 3
contributors: 6
recentReleases: 2
createdAt: "2026-01-05T19:29:51Z"
lastCommitAt: "2026-12-08T18:03:37Z"
lastReleaseAt: "2026-12-08T18:03:51Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 85
undervaluedScore: 47
maintainers: ["Lucifer-wen", "Sebastian2007-dev", "BlueArrow2000"]
openGraphImageUrl: "https://opengraph.githubassets.com/69263796b3607882045de192aac7cf89d8562fa0ee2b25fe283dd6c61d54da97/Lucifer-wen/Eternum-IC"
---

# Eternum-IC

A mod for Eternum 0.9.5 (Ren'Py 8.3) that changes how the MC is related to
Nancy, Penelope, Dalia and Annie. The player picks a mode when a new game
starts; it can be changed any time under **Preferences → IC-Mod**.

| Mode | Map groups | Nancy→Mom in MC lines | Family last name |
|---|---|---|---|
| Full Incest | `mom` + `sister_full` | yes | Annie, Nancy, Dalia, Penelope |
| Nancy as Mom | `mom` | yes | Nancy, Dalia, Penelope |
| Annie as Sister | `sister` | – | Annie |
| Mom + Half-Sister | `mom` + `half_sister` | yes | – |
| Aunt + Stepsister | `aunt` | – | – |
| Disabled | – | – | – |

All of this is defined in one place: [core/modes.rpy](https://github.com/Lucifer-wen/Eternum-IC/blob/HEAD/core/modes.rpy).

---
repo: "GavinMassa/GR2Analyst-Mac"
name: "GR2Analyst-Mac"
description: "1.0 Make GR2Analyst run on MacOS with a simple shell script"
readmeQualityOk: true
url: "https://github.com/GavinMassa/GR2Analyst-Mac"
language: "Shell"
languages: ["Shell"]
languagePcts: [91]
stars: 8
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-12-14T03:41:49Z"
lastCommitAt: "2026-12-16T01:04:29Z"
lastReleaseAt: "2026-12-16T01:04:37Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 27
maintainers: ["GavinMassa"]
openGraphImageUrl: "https://opengraph.githubassets.com/99f78410c8306c8f95987b3804f8bbdb34e75ea3cfe5513d8b1e5178eed63475/GavinMassa/GR2Analyst-Mac"
---

# GR2Analyst 3 on Apple Silicon Macs

Run [GR2Analyst 3](https://www.grlevelx.com/gr2analyst_3/) on an M-series Mac, no Windows virtual machine needed. Radar, live polling, warnings and placefiles all work.

You need an Apple Silicon Mac, about 2 GB of free space, and your own GR2Analyst installer and registration key from [GRLevelX](https://www.grlevelx.com/). This project only does the setup.

> **New in version 4:** scribble circles, working image saves (they were black), saved images on your Mac Desktop, and lower battery use. See [what's new](https://github.com/GavinMassa/GR2Analyst-Mac/blob/HEAD/CHANGELOG.md).

## Install (about 10 minutes)

**1. Make a folder on your Desktop.** Name it `GR2Analyst`.

**2. Download GR2Analyst 3** from [grlevelx.com/gr2analyst_3](https://www.grlevelx.com/gr2analyst_3/). Move the file you get, `gr2analyst_3_setup.exe`, into your new `GR2Analyst` folder.

**3. Open Terminal.** Press **⌘ Space**, type `Terminal` and press **Return**.

**4. Paste this line into Terminal and press Return:**

```bash
cd ~/Desktop/GR2Analyst && curl -fsSL https://raw.githubusercontent.com/GavinMassa/GR2Analyst-Mac/main/get.sh | zsh
```

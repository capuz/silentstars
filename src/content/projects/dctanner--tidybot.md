---
repo: "dctanner/tidybot"
name: "tidybot"
description: "TidyBot: a Raspberry Pi toy-tidying robot prototype with a MuJoCo simulator, Studio and interactive 3D build guide."
readmeQualityOk: true
url: "https://github.com/dctanner/tidybot"
language: "HTML"
languages: ["HTML"]
languagePcts: [85]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-14T19:09:30Z"
lastCommitAt: "2026-12-29T17:40:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 37
maintainers: ["dctanner"]
openGraphImageUrl: "https://opengraph.githubassets.com/448fd7203b3787abae8b35a4d53e7eaa8b0e2ddf69550b39ee7aed03b294dc03/dctanner/tidybot"
---

# TidyBot V1

**[▶ Watch the TidyBot video on X](https://x.com/dctanner/status/2132143352288297267?s=46)**

TidyBot is a small Raspberry Pi robot designed to pick up toys and put them away. You can try a pickup on your computer before buying a single part.

[Set up a physical robot](#pi-agent-and-roam) · [Run a simulation](#run-tidybot-in-studio) · [Navigate a playroom](#navigate-a-playroom) · [Plan your build](#plan-your-build) · [How the brain works](#how-the-tidybot-brain-works) · [Future TODOs](#future-todos)

**Commissioning status:** Simulated pick-and-place works with the Pi agent. The Raspberry Pi service starts with monitoring only. A separate experimental test is limited to one isolated, raised wheel. Physical driving, arm motion and autonomous cleanup are not qualified.

## Get the files

With [Git](https://git-scm.com/downloads) installed, open a terminal and run:

```sh
git clone https://github.com/dctanner/tidybot.git
cd tidybot
```

For the offline demo, skip to [Run TidyBot in Studio](#run-tidybot-in-studio). For a physical robot, start here.

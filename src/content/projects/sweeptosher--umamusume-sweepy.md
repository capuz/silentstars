---
repo: "SweepTosher/umamusume-sweepy"
name: "umamusume-sweepy"
description: "Reinforcement learning powered headless uma bot for android & pc"
readmeQualityOk: true
url: "https://github.com/SweepTosher/umamusume-sweepy"
homepage: "https://boards.4chan.org/vg/catalog#s=uma"
language: "Python"
languages: ["Python", "Kotlin"]
languagePcts: [47, 40]
topics: ["umamusume", "uma"]
stars: 70
forks: 34
openIssues: 0
closedIssues: 98
watchers: 6
contributors: 6
recentReleases: 1
createdAt: "2025-12-30T10:44:33Z"
lastCommitAt: "2026-12-01T11:59:52Z"
lastReleaseAt: "2026-11-28T13:11:20Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 47
maintainers: ["SweepTosher"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1125218936/7d1dc9e0-ad61-44ea-93e1-bfe2e9f9a049"
---

# The actual original umamusume headless bot

Doesn't work on ramonu since it's banned from buying skills. Will work on CM version which I'll release uhh sometime this weekend when I have time to port it to global. (GM coming this weekend too prob the model's done I just need time to port it over)

Android and PC Uma bot that's about 70% to mathematical perfection. High UF with whale decks decent UGS for f2ps.

Serves no real purpose now mainly just a proof of concept that my architecture works and limited to **SPRINT AND MILE** umas for now as it has basically no idea how races work.

Just a taste of what's to come. I need to increase the speed of my race sim before this can be tuned for CMS. (Prob mid GM depends on my working hours/free time)

Keys are infinite for now. Might cut back if my laptop gets stressed too much.

## Install

### PC

Requires Python 3.11–3.14.

```bash
git clone https://github.com/SweepTosher/umamusume-sweepy
cd umamusume-sweepy
python -m pip install -r requirements.txt
python main.py
```

### Android

Download the APK from [Releases](https://github.com/SweepTosher/umamusume-sweepy/releases) or build it yourself.

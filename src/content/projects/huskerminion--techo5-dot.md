---
repo: "HuskerMinion/techo5-dot"
name: "techo5-dot"
description: "Linux firmware for the Echo Dot (2nd gen): no Fire OS, no Alexa. A local Home Assistant voice satellite with all seven mics, Bluetooth speaker mode, signed A/B updates and SSH."
readmeQualityOk: true
url: "https://github.com/HuskerMinion/techo5-dot"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [64, 28]
topics: ["alexa-alternative", "alpine-linux", "biscuit", "bluetooth-speaker", "echo-dot", "esphome", "firmware", "home-assistant", "linux", "local-first"]
stars: 387
forks: 36
openIssues: 13
closedIssues: 81
watchers: 6
contributors: 11
recentReleases: 10
createdAt: "2026-09-16T15:54:17Z"
lastCommitAt: "2026-12-14T19:52:07Z"
lastReleaseAt: "2026-09-19T15:00:35Z"
status: "thriving"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 96
undervaluedScore: 28
maintainers: ["HuskerMinion", "Gurkengewuerz", "b0bs0n"]
openGraphImageUrl: "https://opengraph.githubassets.com/af40a312a76717acd0bfe85b1c57805137acdf037f8a6af74213bc47c05a2a8b/HuskerMinion/techo5-dot"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/huskerminion"]
---

---

TECHO5 Dot replaces Fire OS on the Amazon Echo Dot 2nd generation (2016, codename `biscuit`), the Echo
2nd generation (2017, codename `radar`), the Echo Dot 3rd generation (2018, codename `donut`) and the
Echo Dot 5th generation (2022, codename `cannoli`) with a small Alpine Linux image and one daemon. The
Echo Input (2018, codename `cupcake`) runs on the Echo Dot 3rd gen's image, and the Echo Dot 4th generation
(2020, codename `brownie`) is the newest port, working on its first unit. Each becomes a Home Assistant
voice satellite: it hears the wake word on the device, talks to Home Assistant over its encrypted native
API, and sends nothing to Amazon. It still uses the internet for what you'd expect: checking this repo for
signed updates and setting its clock.

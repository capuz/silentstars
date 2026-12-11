---
repo: "GiordanoSconti/vphone-icloud"
name: "vphone-icloud"
description: "vphone-cli VM 27.2 JB with iCloud access environment. Laboratory experiment, use only secondary accounts, you have been warned!"
readmeQualityOk: true
url: "https://github.com/GiordanoSconti/vphone-icloud"
language: "Python"
languages: ["Python", "Objective-C"]
languagePcts: [59, 20]
stars: 20
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-11-29T21:15:40Z"
lastCommitAt: "2026-12-11T19:54:23Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 79
undervaluedScore: 34
maintainers: ["GiordanoSconti"]
openGraphImageUrl: "https://opengraph.githubassets.com/8995a89a348b37195761d839c9b411f68cf1826a6b84abb0ef293d09fc4bb7bc/GiordanoSconti/vphone-icloud"
---

# VPhoneCliAKD

In-guest Apple ID / iCloud sign-in for [vphone-cli](https://github.com/Lakr233/vphone-cli).
The device-bound parts of the sign-in (ADI/Anisette, APNs push token, AppleAccount
Absinthe/NAC) are computed by a **real jailbroken iPhone** and served to the guest
through Frida agents. The guest only needs `frida-server`: no tweak, no fake SEP.

- How to start the stack, sign in and run diagnostics: [docs/RUNBOOK.md](https://github.com/GiordanoSconti/vphone-icloud/blob/HEAD/docs/RUNBOOK.md)
- What works and what does not: [docs/STATUS.md](https://github.com/GiordanoSconti/vphone-icloud/blob/HEAD/docs/STATUS.md)
- Design and why it is built on Frida agents: [docs/ARCHITECTURE.md](https://github.com/GiordanoSconti/vphone-icloud/blob/HEAD/docs/ARCHITECTURE.md)

---
repo: "ucsandman/SideTap"
name: "SideTap"
description: "Your iPhone, driven from Windows: LLM agents tap, type, and read the screen over USB"
readmeQualityOk: true
url: "https://github.com/ucsandman/SideTap"
homepage: "https://sidetap.io"
language: "Python"
languages: ["Python"]
languagePcts: [79]
stars: 113
forks: 25
openIssues: 6
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-08-09T08:36:44Z"
lastCommitAt: "2026-12-29T22:51:18Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 71
undervaluedScore: 11
maintainers: ["ucsandman", "Bre4dWasHere", "claude"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1328597658/1d132e97-e015-4267-b76d-c7eda760fc69"
fundingLinks: ["GITHUB:https://github.com/ucsandman", "BUY_ME_A_COFFEE:https://buymeacoffee.com/wes_sander"]
---

# SideTap

**Let an LLM agent see and control a real iPhone from a Windows desktop. No Mac, no Xcode, no Appium server, no jailbreak, free Apple ID.**

Every iPhone automation route assumes you own a Mac. This one does not. SideTap drives a real iPhone over USB using [go-ios](https://github.com/danielpaulus/go-ios) and [WebDriverAgent](https://github.com/appium/WebDriverAgent), wrapped in a small Python harness an agent (or a human) can use directly.

It is a Windows rebuild of [phone-harness](https://github.com/ShawnPana/phone-harness), which relies on macOS iPhone Mirroring. Bonus over the original: WebDriverAgent exposes the real UI element tree, so the agent reads exact buttons and labels instead of OCR guesses.

```
[iPhone iOS 17+] .. WebDriverAgent app (sideloaded once, free Apple ID)
      | USB
[Windows]  go-ios (tunnel + launch + port forward)  ->  Python harness  ->  live viewer
      |
[Agent]    phone-harness <<'PY' ... PY   (helpers pre-imported)
```

## Set it up with an agent

Skip the manual setup: paste this into Claude Code (or Codex) on your Windows PC and let it drive, asking you only for the steps that need your hands.

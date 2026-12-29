---
repo: "seeeeeeong/tetherless"
name: "tetherless"
description: "Use your Android phone's data on your Mac or PC without touching the hotspot allowance. No root."
readmeQualityOk: true
url: "https://github.com/seeeeeeong/tetherless"
language: "Kotlin"
languages: ["Kotlin", "PowerShell", "Shell"]
languagePcts: [38, 25, 21]
topics: ["android", "kotlin", "macos", "proxy", "sing-box", "socks5", "tethering", "cli", "hotspot", "mobile-data"]
stars: 6
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 7
createdAt: "2026-12-05T04:34:09Z"
lastCommitAt: "2026-12-29T14:08:08Z"
lastReleaseAt: "2026-12-28T16:28:20Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 78
undervaluedScore: 35
maintainers: ["seeeeeeong"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1484299205/60d28fb5-bf25-461a-bf13-453d82580e76"
promoted: true
---

# Tetherless

**English** | [한국어](https://github.com/seeeeeeong/tetherless/blob/HEAD/README.ko.md)

**Use your phone's data on your computer, without touching the hotspot allowance.**

Many plans come with plenty of data for the phone and only a little for the hotspot. Tetherless sends everything your computer does through an app on your Android phone, so Android counts it as that app's data instead of tethering. No root.

- **Everything goes through**, not only the browser: `git push`, package managers, SSH, games and video calls, over TCP and UDP.
- **It turns on by itself** when the computer joins the phone's hotspot and the app is open.
- **It never falls back in secret.** If the app stops, the computer loses internet instead of using up the hotspot allowance, and a notification tells you why.
- **Nobody sits in between.** Traffic goes from the computer to the phone to the internet, without an account, ads or a server of ours.

## Get started

1. **On the phone** (Android 12 or later), install the APK from [Releases](https://github.com/seeeeeeong/tetherless/releases), open Tetherless and turn on the hotspot. Allow notifications and the battery exemption when it asks.

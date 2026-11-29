---
repo: "barismd/BariStore"
name: "BariStore"
description: "An app store for iPhone and iPad that needs no computer."
readmeQualityOk: true
url: "https://github.com/barismd/BariStore"
language: "Rust"
languages: ["Rust"]
languagePcts: [86]
stars: 243
forks: 17
openIssues: 1
closedIssues: 4
watchers: 0
contributors: 2
recentReleases: 8
createdAt: "2026-10-14T05:26:36Z"
lastCommitAt: "2026-11-29T12:22:32Z"
lastReleaseAt: "2026-11-29T12:25:17Z"
status: "newborn"
tags: ["release_machine"]
healthScore: 76
undervaluedScore: 12
maintainers: ["barismd"]
openGraphImageUrl: "https://opengraph.githubassets.com/56893078f73d558dbe0977309f45b72a45db217f26e5bfc0e9a31e6ce136f1ef/barismd/BariStore"
---

Install, refresh and update sideloaded apps with a free Apple ID.</p>

> **Note**
>
> Apple removed Open Minis, the app BariStore first ran in, from the App Store. BariStore goes on in
> [rootshell](https://apps.apple.com/app/id6755794662). Still on Open Minis?
> [About BariStore on Open Minis](https://github.com/barismd/BariStore/tree/minis#readme).

## Install

**Before you install**, once (iOS 27 or newer):

1. Install [rootshell](https://apps.apple.com/app/id6755794662) and
   [LocalDevVPN](https://apps.apple.com/app/id6755608044) from the App Store.
2. **Developer Mode: On** (Settings › Privacy & Security › Developer Mode, then Restart). Not listed? It appears
   once BariStore starts pairing.
3. **LocalDevVPN:** on Wi-Fi, open it and tap **Connect**.
4. **rootshell › Settings › General:** Location Diary Mode **On**, Terminal Notifications **On**.
5. **rootshell › Settings › Terminal:** Open Links from Programs **On**.
6. **Local Network:** tap **Allow** when rootshell asks.

**Install:** paste this line into rootshell and press Return:

```sh
sh -c "$(curl -fsSL https://barismd.github.io/BariStore/install.sh)"
```

---
repo: "neverh8me/abi-merchant-helper"
name: "abi-merchant-helper"
description: "ABI: Merchant Helper - Field Merchant mystery cargo helper for Arena Breakout: Infinite: sound + screen recognition with red-item odds and payback."
readmeQualityOk: true
url: "https://github.com/neverh8me/abi-merchant-helper"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [74]
stars: 14
forks: 4
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-23T08:22:09Z"
lastCommitAt: "2026-12-15T09:53:22Z"
lastReleaseAt: "2026-10-25T00:17:52Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 44
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/a3a4d17abb598553d1b2ea5fc9843185a8784d906ef8d276bd73fc642f276884/neverh8me/abi-merchant-helper"
---

# ABI: Merchant Helper

**ABI: Merchant Helper** is a Windows app for *Arena Breakout: Infinite*, written in Rust. It helps you work out what is inside the Field Merchant's mystery cargo before you buy it.

The app listens to the game's sound when you drag a cargo, and it watches the merchant window. From these it shows:

- which items the cargo can contain, with a percentage for each;
- the chance that the cargo holds a red (legendary) item.

## Features

- **Two views.** **Catch** shows only what you need at the merchant: the result, the map, the best buys and the session. **Setup** holds the rest: screen and language, merchant options, sound level, the log, your sounds and the help.
- **Calm look.** A soft graphite theme instead of black, one accent colour, buttons of one height and shape. The answer comes first and big: the verdict, a red-chance bar, the items and the payback; under the map the best buys and the session as plain tiles.
- **Sound recognition.** When you drag a cargo, the game plays a pickup sound that depends on the item inside. ABI: Merchant Helper matches that sound against a library of reference game sounds and narrows down the possible items.

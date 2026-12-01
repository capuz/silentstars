---
repo: "neverh8me/abi-merchant-helper"
name: "abi-merchant-helper"
description: "ABI: Merchant Helper - Field Merchant mystery cargo helper for Arena Breakout: Infinite: sound + screen recognition with red-item odds and payback."
readmeQualityOk: true
url: "https://github.com/neverh8me/abi-merchant-helper"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [74]
stars: 11
forks: 3
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-23T08:22:09Z"
lastCommitAt: "2026-12-01T11:55:19Z"
lastReleaseAt: "2026-10-25T00:17:52Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 46
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/8ab9d2b57aacd5f7a3ff2edfd86a1eb74dbb44b1b132f66343d4ec8f5b906f48/neverh8me/abi-merchant-helper"
---

# ABI: Merchant Helper

**ABI: Merchant Helper** is a Windows app for *Arena Breakout: Infinite*, written in Rust. It helps you work out what is inside the Field Merchant's mystery cargo before you buy it.

The app listens to the game's sound when you drag a cargo, and it watches the merchant window. From these it shows:

- which items the cargo can contain, with a percentage for each;
- the chance that the cargo holds a red (legendary) item.

## Features

- **Two views.** **Catch** shows only what you need at the merchant: the result, the map, the best buys and the session. **Setup** holds the rest: screen and language, merchant options, sound level, the log, your sounds and the help.
- **Sound recognition.** When you drag a cargo, the game plays a pickup sound that depends on the item inside. ABI: Merchant Helper matches that sound against a library of reference game sounds and narrows down the possible items.
- **Red chance.** The probability combines four inputs: the sound, the cargo size, the cargo label (Common / Uncommon / Rare Mystery Cargo or a category like *Tools*) and the price.

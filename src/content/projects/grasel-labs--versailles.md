---
repo: "Grasel-Labs/Versailles"
name: "Versailles"
description: "Open-source real-time computer-use agent for the desktop: voice + live screen, bring-your-own decision and text models."
readmeQualityOk: true
url: "https://github.com/Grasel-Labs/Versailles"
homepage: "https://github.com/Grasel-Labs/Versailles/releases/latest"
language: "Swift"
languages: ["Swift"]
languagePcts: [94]
topics: ["accessibility", "automation", "computer-use", "macos", "swift", "voice-assistant"]
stars: 203
forks: 22
openIssues: 4
closedIssues: 405
watchers: 2
contributors: 5
recentReleases: 5
createdAt: "2026-12-19T03:12:27Z"
lastCommitAt: "2026-12-29T16:40:44Z"
lastReleaseAt: "2026-12-28T21:24:32Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 100
undervaluedScore: 35
maintainers: ["graseeel"]
openGraphImageUrl: "https://opengraph.githubassets.com/6f49376991b7caae2781ec715c96bc813cec747a9fa253d4580d96f34990c4c4/Grasel-Labs/Versailles"
---

# Versailles

Versailles is a free, open-source voice assistant that uses your Mac, Windows PC
or Ubuntu computer for you. You speak or type, it looks at the screen, clicks,
types and scrolls, and you can stop it at any moment.

It is bring-your-own-key (BYOK): you choose the models and use your own API
keys or subscriptions. Nothing that exists today will be locked behind a paid
plan. It is written in Swift 6.

**Pre-alpha.** Things change quickly and some of them will break.

## Download and install

Get the installer and its `.sha256` file from
[Releases](https://github.com/Grasel-Labs/Versailles/releases).

### Mac

You need a Mac with Apple Silicon (M1 or later) and macOS 14 or later. The app
is signed by the developer and notarized by Apple.

1. Download `Versailles-<version>.dmg` and `Versailles-<version>.dmg.sha256`.
2. To check the download (optional), run this in the folder with both files:
   `shasum -a 256 -c Versailles-<version>.dmg.sha256`
3. Open the `.dmg`, drag Versailles to Applications, and open it from there. It
   lives in the menu bar and walks you through the setup.

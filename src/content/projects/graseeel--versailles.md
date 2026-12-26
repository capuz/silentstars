---
repo: "graseeel/Versailles"
name: "Versailles"
description: "Open-source real-time computer-use agent for the desktop: voice + live screen, bring-your-own decision and text models."
readmeQualityOk: true
url: "https://github.com/graseeel/Versailles"
homepage: "https://github.com/graseeel/Versailles/releases/latest"
language: "Swift"
languages: ["Swift"]
languagePcts: [96]
topics: ["accessibility", "automation", "computer-use", "macos", "swift", "voice-assistant"]
stars: 159
forks: 18
openIssues: 19
closedIssues: 383
watchers: 2
contributors: 5
recentReleases: 4
createdAt: "2026-12-19T03:12:27Z"
lastCommitAt: "2026-12-26T23:47:35Z"
lastReleaseAt: "2026-12-26T07:08:23Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 36
maintainers: ["graseeel"]
openGraphImageUrl: "https://opengraph.githubassets.com/f7fc6e6fb4df14f3eb57daa4b3c0bbf9aa25046805e6a9afbf84634c82a64d4a/graseeel/Versailles"
---

# Versailles

Versailles is a free, open-source voice assistant that uses your Mac or Windows
PC for you. You speak or type, it looks at the screen, clicks, types and
scrolls, and you can stop it at any moment.

It is bring-your-own-key (BYOK): you choose the models and use your own API
keys or subscriptions. Nothing that exists today will be locked behind a paid
plan. It is written in Swift 6.

**Pre-alpha.** Things change quickly and some of them will break.

## Download and install

Get the installer and its `.sha256` file from
[Releases](https://github.com/graseeel/Versailles/releases).

### Mac

You need a Mac with Apple Silicon (M1 or later) and macOS 14 or later. The app
is signed and notarized by Apple.

1. Download `Versailles-<version>.dmg` and `Versailles-<version>.dmg.sha256`.
2. To check the download (optional), run this in the folder with both files:
   `shasum -a 256 -c Versailles-<version>.dmg.sha256`
3. Open the `.dmg`, drag Versailles to Applications, and open it from there. It
   lives in the menu bar and walks you through the setup.

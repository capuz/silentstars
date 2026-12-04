---
repo: "xtanion/argon"
name: "argon"
description: "Arc-style native macOS browser built on Chromium"
readmeQualityOk: true
url: "https://github.com/xtanion/argon"
language: "Swift"
languages: ["Swift"]
languagePcts: [80]
topics: ["arc-browser", "browser", "chromium", "helium", "macos"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-09T19:31:51Z"
lastCommitAt: "2026-12-04T19:51:31Z"
lastReleaseAt: "2026-11-14T19:35:35Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 69
undervaluedScore: 44
maintainers: ["xtanion"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1451792924/2157e685-14ea-48b2-8ce0-b137824779cd"
---

# Argon

An Arc-style browser for macOS. A native Swift + AppKit app owns the whole
interface: sidebar, spaces, command bar and page card. Chromium supplies the
engine and Chrome's back-end services.

See [docs/features.md](https://github.com/xtanion/argon/blob/HEAD/docs/features.md) for everything Argon does.

## Installation

Argon needs an Apple silicon Mac running macOS 13 or later.

1. Download the latest `Argon-<version>-arm64.dmg` from
   [Releases](https://github.com/xtanion/argon/releases).
2. Open the DMG and drag Argon into Applications.
3. Open Argon from Applications.

Later versions install from the update card at the bottom of the sidebar.

### "Apple could not verify Argon"

Argon is signed with a free Apple development certificate, not a paid
Developer ID, so Apple hasn't notarized it. The first time you open it, macOS
blocks it with a warning that it can't check the app for malicious software.
To open it anyway:

1. Click **Done** on the warning.
2. Open **System Settings > Privacy & Security** and scroll down to Security.
3. Next to "Argon was blocked to protect your Mac", click **Open Anyway**.
4. Confirm with **Open Anyway** again and enter your password.

---
repo: "itaober/atst"
name: "atst"
description: "a(i)-text-select-translate — a tiny menu-bar translator for macOS."
readmeQualityOk: true
url: "https://github.com/itaober/atst"
language: "Swift"
languages: ["Swift"]
languagePcts: [97]
stars: 19
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-05-22T05:48:00Z"
lastCommitAt: "2026-12-16T16:24:35Z"
lastReleaseAt: "2026-09-07T11:11:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 72
undervaluedScore: 12
maintainers: ["itaober"]
openGraphImageUrl: "https://opengraph.githubassets.com/eaa51d99b8aa14fcc7dc1d7f7f6bd82104243aa642f52c7215a910bc7513ba66/itaober/atst"
---

# atst

Translate selections, screenshots, or text you type in the macOS menu bar. No account needed.

**[Download atst.dmg](https://github.com/itaober/atst/releases/latest/download/atst.dmg)** · [简体中文](https://github.com/itaober/atst/blob/HEAD/README.zh-CN.md) · [Updates](#updates) · [Usage](#usage) · [Privacy](#privacy)

## Install

**Apple silicon · macOS 14 or later.** On an Intel Mac, [build from source](#build-from-source).

Open `atst.dmg`, drag **atst** into **Applications**, then open it from there. You can ignore `appcast.xml` on the release page.

> **“Apple could not verify…” on first launch?** atst isn’t notarized.
>
> 1. Dismiss the alert. Check the file against the SHA-256 on [GitHub Releases](https://github.com/itaober/atst/releases/latest).
> 2. If it matches and you trust the source, find atst in **System Settings → Privacy & Security**. Click **Open Anyway** and confirm. [Apple’s guide](https://support.apple.com/en-us/102445)

If the file is in Downloads, run `shasum -a 256 ~/Downloads/atst.dmg` in Terminal. Compare the first 64 characters with the checksum for the same release. If they differ, discard the file.

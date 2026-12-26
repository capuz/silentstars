---
repo: "threadalus/Auger-Tizen"
name: "Auger-Tizen"
description: "Third-party Samsung TV client for Silo self-hosted media servers. Supports Tizen 8.0+; Tizen 5.0 to 7.0 is experimental."
readmeQualityOk: true
url: "https://github.com/threadalus/Auger-Tizen"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
topics: ["silo", "apps2samsung", "auger", "samsung-tv", "tizen"]
stars: 15
forks: 5
openIssues: 43
closedIssues: 463
watchers: 2
contributors: 5
recentReleases: 10
createdAt: "2026-10-18T02:03:33Z"
lastCommitAt: "2026-12-26T20:50:35Z"
lastReleaseAt: "2026-11-25T23:56:12Z"
status: "thriving"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 98
undervaluedScore: 56
maintainers: ["threadalus", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1423909878/d0cded23-c5fa-4e3c-923b-84b8c024380f"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/plaintextlab"]
discussionCount: 1
---

# Auger

Auger is a third-party Samsung TV client for [Silo](https://siloserver.org), the self-hosted media server.
It is not made by, endorsed by, or affiliated with Silo Media L.L.C.

It is a Tizen web app (`.wgt`) for Samsung TVs running Tizen 5.0 or later.
The installed OS version, not the TV's model year, decides compatibility; versions before 5.0 are not supported.
Support for Tizen 5.0 to 7.0 is experimental: it has run in those versions of Chromium on a computer, but not yet on a TV.
[FEATURES.md](https://github.com/threadalus/Auger-Tizen/blob/HEAD/FEATURES.md) lists what it does today and tracks parity with Silo's Apple TV app.

## How it works

1. **Sign in.** Approve a device code from another device, or use a password, then pick a profile and enter its PIN if it has one.
2. **Browse.** Auger reads your libraries through Silo's native `/api/v2`, and nothing else.
3. **Play.** The server plans Direct Play, Remux or an HLS Transcode from what the TV can decode, and Samsung's AVPlay plays it.

## Screenshots

| Home | Movies |
| --- | --- |
|  |  |

| Series Details | Search |
| --- | --- |
|  |  |

---
repo: "hamidzr/webcam-mods"
name: "webcam-mods"
description: "Face tracking, bg removal, crop, zoom, record & replay, and more webcam mods"
readmeQualityOk: true
url: "https://github.com/hamidzr/webcam-mods"
homepage: "https://latentbyte.com/products/webcam-mods"
language: "Python"
languages: ["Python"]
languagePcts: [86]
topics: ["v4l2", "v4l2loopback", "webcam-streaming", "webcam"]
stars: 73
forks: 7
openIssues: 0
closedIssues: 13
watchers: 4
contributors: 4
recentReleases: 0
createdAt: "2020-04-26T02:41:40Z"
lastCommitAt: "2026-12-27T15:28:26Z"
lastReleaseAt: "2021-12-26T03:28:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "funded"]
healthScore: 84
undervaluedScore: 53
maintainers: ["hamidzr"]
openGraphImageUrl: "https://opengraph.githubassets.com/d6882760f5f2cce7c6f5176043ef8ac3228ed02d66ecdef8ec9ec39a3b53518a/hamidzr/webcam-mods"
fundingLinks: ["CUSTOM:https://latentbyte.com/support-us?app=webcam-mods&utm_source=webcam-mods&utm_medium=github&utm_campaign=support"]
---

# Webcam Mods

Face tracking, background blur/replacement, crop, brightness and bounded replay
for a virtual camera. Python 3.14 processing runs on macOS and Linux. macOS also
has an optional native menu bar app. Windows adapters exist but current Windows
installation and hardware behavior are unverified.

Product page: [Webcam Mods on Latent Byte](https://latentbyte.com/products/webcam-mods?utm_source=webcam-mods&utm_medium=github&utm_campaign=website).

## Install

| System | Install | Camera your call app sees |
| --- | --- | --- |
| Mac with Apple silicon, macOS 13 or newer | Homebrew | OBS Virtual Camera |
| Linux, x86-64 or arm64 | from source | v4l2loopback device |
| Intel Mac | not supported | |
| Windows | not verified | |

### macOS

1. Install with [Homebrew](https://brew.sh):

   ```sh
   brew install latentbyte/tap/webcam-mods
   brew install --cask latentbyte/tap/webcam-mods-app  # optional menu bar app
   ```

2. See it work in a preview window, before setting up OBS. Allow camera access
   when macOS asks; the command waits a minute for your answer. Escape closes
   the window.

   ```sh
   webcam_mods bg-blur --output preview --no-controls
   ```

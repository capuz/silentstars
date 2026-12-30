---
repo: "Nihondo/DeskMelt"
name: "DeskMelt"
description: "Remote desktop that shows individual windows of a remote Mac or Windows PC as local windows, over Tailscale"
readmeQualityOk: true
url: "https://github.com/Nihondo/DeskMelt"
homepage: "https://products.desireforwealth.com/products/deskmelt"
language: "Rust"
languages: ["Rust", "Swift"]
languagePcts: [51, 33]
topics: ["android", "ios", "ipados", "macos", "remote-desktop", "rust", "swift", "tailscale", "windows"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-12-24T06:26:36Z"
lastCommitAt: "2026-12-30T11:00:53Z"
lastReleaseAt: "2026-12-28T05:44:43Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 52
maintainers: ["Nihondo", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d64ef6421336bff4299b59a43663394cbb928ead263117467a96aba7410b8f5c/Nihondo/DeskMelt"
---

# DeskMelt

[English](https://github.com/Nihondo/DeskMelt/blob/HEAD/README.md) | [日本語](https://github.com/Nihondo/DeskMelt/blob/HEAD/README_ja.md)

**[Download the latest release](https://github.com/Nihondo/DeskMelt/releases/latest)** for Mac, Windows, iPad, iPhone and Android.

> **iPad and iPhone**: Install the public beta with [TestFlight](https://testflight.apple.com/join/x8j59gMD).
>
> **Android**: The app is not on Google Play, so for now you have to sideload the `.apk` file from the release. See [Download](#download) for the steps.

DeskMelt is a remote desktop application that brings individual windows from another computer (a Mac or a Windows PC) onto your local Mac, Windows PC, iPad, iPhone, or Android device as if they were native local windows. Instead of mirroring and monopolizing an entire remote desktop, you can selectively open only the windows you need and place them side by side with your local applications.

---

## System Requirements

**[Tailscale](https://tailscale.com) is required.** Install it on both the server and the client, and sign both in to the same Tailscale network (tailnet). Encoding and decoding the video have these requirements:

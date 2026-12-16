---
repo: "antonin-biernacki/tuxdrop"
name: "tuxdrop"
description: "AirDrop-compatible file sharing for GNOME, on top of owly. Not affiliated with Apple."
readmeQualityOk: true
url: "https://github.com/antonin-biernacki/tuxdrop"
language: "Rust"
languages: ["Rust"]
languagePcts: [78]
topics: ["airdrop", "awdl", "file-sharing", "gnome", "gnome-shell-extension", "gtk4", "linux", "nautilus", "rust"]
stars: 7
forks: 0
openIssues: 2
closedIssues: 61
watchers: 0
contributors: 1
recentReleases: 8
createdAt: "2026-11-27T02:28:16Z"
lastCommitAt: "2026-12-16T02:10:54Z"
lastReleaseAt: "2026-12-08T02:55:15Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 56
maintainers: ["antonin-biernacki"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1473888765/a6e9aa6a-129f-4db1-894b-7ca9689d1a1d"
---

Share files between GNOME and nearby iPhones and iPads, with AirDrop-compatible wireless sharing.<br>
  A Quick Settings toggle, notifications to accept incoming files and a "Send with TuxDrop" entry in Files,<br>
  on top of <a href="https://github.com/t4t5/owly">owly</a>, which runs the wireless protocols.

  or <a href="https://github.com/antonin-biernacki/tuxdrop/releases/download/v0.6.1/tuxdrop-0.6.1-1-x86_64.pkg.tar.zst">Arch Linux</a>,
  with <a href="https://github.com/t4t5/owly/releases/latest">owly's package</a>

## What it does

The TuxDrop toggle in Quick Settings makes the computer visible to nearby iPhones and iPads, for 10 minutes or until turned off. When visibility can't work, for example without a supported Wi-Fi card, the menu says why in one sentence.

Each incoming request shows a notification with the sender's name, what it offers and its size. Nothing is received without an answer, unless "Ask Before Receiving" is turned off in the settings, and then only while visible for 10 minutes. Files go to `~/TuxDrop`, bookmarked in the sidebar of Files.

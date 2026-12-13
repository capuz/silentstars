---
repo: "on-my-machine-works/kali-on-cardputerzero"
name: "kali-on-cardputerzero"
description: "Pocket Kali Linux cyberdeck for the M5Stack CardputerZero (Cardputer Zero). Installs from Stock OS with no PC. BadUSB, Stealth Mode, Flipper Zero emulation."
readmeQualityOk: true
url: "https://github.com/on-my-machine-works/kali-on-cardputerzero"
homepage: "https://on-my-machine-works.github.io/kali-on-cardputerzero/"
language: "Rust"
languages: ["Rust", "C"]
languagePcts: [55, 21]
topics: ["arm64", "cardputerzero", "kali-linux", "m5stack", "cardputer", "cardputer-zero", "cm0", "cyberdeck", "embedded-linux", "handheld"]
stars: 96
forks: 6
openIssues: 0
closedIssues: 6
watchers: 6
contributors: 1
recentReleases: 10
createdAt: "2026-11-11T07:58:35Z"
lastCommitAt: "2026-12-13T18:59:49Z"
lastReleaseAt: "2026-11-29T13:09:15Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 40
maintainers: ["Lwrless"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1453687262/a9f3af0a-00a2-4e93-b97c-78320555dd0e"
discussionCount: 2
---

# Kali Linux Cyberdeck Edition for M5Stack CardputerZero (`arm64`)

> The code and docs on `main` may include unreleased features. On your CardputerZero, check **Settings → System info → Cyberdeck** for your version. To read its docs, open the `main` dropdown on [GitHub](https://github.com/on-my-machine-works/kali-on-cardputerzero), choose **Tags**, and select your version.

Cyberdeck Edition is an opinionated [Kali Linux](https://www.kali.org/) remix built for the [M5Stack CardputerZero](https://docs.m5stack.com/en/CardputerZero) handheld (Cardputer Zero; `RP3A0`, 512 MB RAM). Most ARM images put a desktop OS onto a small board. This remix builds a text-first pocket cyberdeck OS around the 1.9" display, 46-key keyboard, and onboard I/Os.

My CardputerZero arrived after a long wait from its Kickstarter campaign. Once I held it, I saw that the hardware fit this kind of system well. While also waiting for [Flipper One](https://docs.flipper.net/one), I combined its handheld UI ([`flipctl-slint`](https://github.com/flipperdevices/flipctl-slint)), `arm64` Kali tools, and M5Stack drivers.

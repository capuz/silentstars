---
repo: "ekremx25/9070XT-9060XT-Hackintosh-macOS"
name: "9070XT-9060XT-Hackintosh-macOS"
description: "macOS (Hackintosh) driver for AMD Radeon RX 9070 / 9070 XT and RX 9060 XT (RDNA4): kernel driver, display, Metal, video decode/encode, one-click installer"
readmeQualityOk: true
url: "https://github.com/ekremx25/9070XT-9060XT-Hackintosh-macOS"
language: "Rust"
languages: ["Rust", "C++", "C"]
languagePcts: [33, 31, 28]
topics: ["amd", "amd-gpu", "amdgpu", "driver", "gpu-driver", "graphics-driver", "hackintosh", "hackintosh-amd", "kext", "macos"]
stars: 8
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 8
createdAt: "2026-11-30T05:40:34Z"
lastCommitAt: "2026-12-02T09:29:14Z"
lastReleaseAt: "2026-12-02T08:37:37Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 90
undervaluedScore: 53
maintainers: ["ekremx25", "moka12579"]
openGraphImageUrl: "https://opengraph.githubassets.com/738da00cd7830320868cf136a60fbab43c97ef3e61ce26f2b492b0d047413db5/ekremx25/9070XT-9060XT-Hackintosh-macOS"
fundingLinks: ["CUSTOM:https://paypal.me/EdenEko"]
---

> ### Support
> **If this project helps you, a small donation would mean a lot: I'd like to buy a plane ticket to spend New Year's with my family. Thank you! 🙂**
>
> **PayPal:** [paypal.me/EdenEko](https://paypal.me/EdenEko)
>
> **USDT (TRC20 / Tron): `TNgv4mS487ehi96rg5TF5Lgij9fbtASXMM`**
>
> **Send USDT on the TRC20 (Tron) network only; funds sent on another network can be lost.**

> **Download:** the installer DMG is on the [Releases](https://github.com/ekremx25/9070XT-9060XT-Hackintosh-macOS/blob/HEAD/../../releases/latest) page (`RDNA4-macOS-0.1.0-rc6a.dmg`).
> **New in rc6a:** hardware **AV1** decoding, and **Safari on the card** (drawing + AV1 / VP9 / YouTube live / H.264 / HEVC): Safari's
> load on YouTube drops from about 100 % of a core to 2-4 %. Needs `authenticated-root` disabled, see
> [AV1 hardware decoding](#av1-hardware-decoding-youtube-safari-edge).
> It installs on an **RX 9070 / RX 9070 XT** (proven on the developer's machine) and on an **RX 9060 XT** (experimental: desktop,
> Metal and two monitors work on a tester's card; open issues below).

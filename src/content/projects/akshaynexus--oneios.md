---
repo: "akshaynexus/OneiOS"
name: "OneiOS"
description: "Run iOS 27 alongside One UI on a temp root Samsung Devices with OneOS-style switching—powered by a custom iKernel runtime giving the iOS guest native hardware access, near-native speeds, and proper CPU/GPU acceleration."
readmeQualityOk: true
url: "https://github.com/akshaynexus/OneiOS"
language: "Rust"
languages: ["Rust"]
languagePcts: [79]
stars: 179
forks: 74
openIssues: 3
closedIssues: 154
watchers: 3
contributors: 18
recentReleases: 10
createdAt: "2026-11-10T11:25:48Z"
lastCommitAt: "2026-12-21T19:49:31Z"
lastReleaseAt: "2026-11-16T11:08:52Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 99
undervaluedScore: 36
maintainers: ["akshaynexus"]
openGraphImageUrl: "https://opengraph.githubassets.com/ef56032c680df3fba7d95cf028d64523e76d800c920137f437944a5764d4f200/akshaynexus/OneiOS"
---

# OneiOS

> **Warning**
>
> **Known limitation: Apple ID sign-in and FairPlay do not work.**
> Only basic App Store browsing while signed out works. Apple ID sign-in and verification, App Store downloads and purchases, and FairPlay-protected content are not supported.
> **Please don't open issues for these known limitations.** Report unrelated bugs separately.

Run **iOS 27** alongside One UI on a rooted **Samsung Galaxy S24 Ultra** (`SM-S928B`), OneiOS's primary test device. Other phones have different levels of support; check the [device list](#devices) for your exact model and iOS version. Nothing is flashed: the iOS image lives in a folder and Android's Linux kernel keeps running.
The Galaxy A55 port is experimental; see the [A55 boot notes](https://github.com/akshaynexus/OneiOS/blob/HEAD/docs/a55.md).
The [experimental Galaxy profiles](https://github.com/akshaynexus/OneiOS/blob/HEAD/docs/foldables.md) cover Z Fold5–7 (iPhone Duo, `iPhone19,4` / `24B91034`), Z Flip5 and Flip7, S23+ and S23 Ultra. These new profiles have not been booted.

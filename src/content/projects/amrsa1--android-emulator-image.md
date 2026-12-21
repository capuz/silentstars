---
repo: "amrsa1/Android-Emulator-image"
name: "Android-Emulator-image"
description: "Android emulator in Docker for mobile test automation on Linux. Appium and ADB included; run headless in CI or watch via VNC. Experimental ARM64/Apple Silicon M3+ support in PR #33."
readmeQualityOk: true
url: "https://github.com/amrsa1/Android-Emulator-image"
homepage: "https://amrsa1.github.io/Android-Emulator-image/"
language: "Shell"
languages: ["Shell"]
languagePcts: [80]
topics: ["android", "automation", "containers", "docker", "docker-image", "emulator", "testing", "adb", "android-emulator", "android-sdk"]
stars: 186
forks: 64
openIssues: 0
closedIssues: 22
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2023-01-24T21:35:56Z"
lastCommitAt: "2026-12-21T11:02:30Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 30
maintainers: ["amrsa1"]
openGraphImageUrl: "https://opengraph.githubassets.com/04fe411b7a1c97154589f5ae6deb4d90e734cba7e96d2a56f653b9545b7c59db/amrsa1/Android-Emulator-image"
discussionCount: 1
---

[Apple silicon](#apple-silicon) · [VNC desktop](#vnc-desktop) · [Linux KVM](#linux-kvm) · [First test](#first-test) · [Configuration](https://github.com/amrsa1/Android-Emulator-image/blob/HEAD/docs/guide.md) · [Troubleshooting](https://github.com/amrsa1/Android-Emulator-image/blob/HEAD/docs/guide.md#troubleshooting)

The Docker image contains an **Android Virtual Device (AVD), the emulator, ADB and Appium**. The emulator process runs inside the container. A single WebDriver endpoint at `http://127.0.0.1:4723` lets you automate Android with UiAutomator2.

On a Mac, [Lima](https://lima-vm.io/) starts a dedicated ARM64 Linux VM with nested virtualization. Docker Engine runs there and passes `/dev/kvm` to the container. Your Mac needs no Android Studio installation, Android SDK, AVD or ADB server. Your existing Docker context stays unchanged.

*Live VNC session on an M4 Pro. Appium opened Android Settings on the left. The terminal on the right runs inside the same container.*

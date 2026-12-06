---
repo: "ssfuisu/cortex"
name: "cortex"
description: "Cortex Terminal: run real Ubuntu 26.04 LTS (glibc 2.43, apt) natively on Android. No root, no PRoot, no containers, no VM. A fast Termux alternative for arm64 and armv7, with 50 languages."
readmeQualityOk: true
url: "https://github.com/ssfuisu/cortex"
homepage: "https://ssfuisu.github.io/cortex/"
language: "C"
languages: ["C", "Kotlin"]
languagePcts: [41, 31]
topics: ["android", "android-terminal", "arm64", "bash", "debian", "developer-tools", "glibc", "linux", "rootless", "shell"]
stars: 105
forks: 12
openIssues: 1
closedIssues: 36
watchers: 4
contributors: 3
recentReleases: 10
createdAt: "2026-09-06T13:19:03Z"
lastCommitAt: "2026-12-06T12:23:05Z"
lastReleaseAt: "2026-10-23T05:06:48Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 98
undervaluedScore: 39
maintainers: ["ssfuisu", "github-actions[bot]", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/bafca020b391325fa82235fc1926712c968d788ffebfc5fad21400c92b230fe7/ssfuisu/cortex"
---

Ubuntu's own arm64 programs, installed with <code>apt</code>, running on the phone's CPU and kernel.

---

## In one paragraph

Cortex is an Android terminal app that ships an Ubuntu 26.04 root file system (built from Ubuntu's official arm64 and armhf images) and runs it inside the app's private storage. The programs are the ones from Ubuntu's archive, not rebuilt for Android. They run as ordinary processes of the app, directly on the CPU, and their system calls go straight to Android's Linux kernel. What makes that work is a library loaded into every program with `LD_PRELOAD`: it maps paths like `/usr` and `/etc` into the app's storage and covers for the things Android does not let an app do. Nothing traces the programs and nothing virtualizes them.

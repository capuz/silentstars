---
repo: "peternmuller/revanced-morphe-builder"
name: "revanced-morphe-builder"
description: "An APK and Magisk/KernelSU module builder for Morphe/RVX/Reseam apps. Updated hourly."
readmeQualityOk: true
url: "https://github.com/peternmuller/revanced-morphe-builder"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["revanced", "revanced-extended", "revanced-magisk", "revanced-music", "revanced-youtube", "revanced-magisk-module", "magisk", "magisk-module", "rv", "rvx"]
stars: 305
forks: 36
openIssues: 0
closedIssues: 15
watchers: 11
contributors: 26
recentReleases: 0
createdAt: "2024-07-16T23:47:19Z"
lastCommitAt: "2026-12-12T21:31:24Z"
lastReleaseAt: "2024-09-07T02:04:38Z"
status: "thriving"
tags: []
healthScore: 87
undervaluedScore: 39
maintainers: ["j-hc", "peternmuller", "xvergilantte"]
openGraphImageUrl: "https://opengraph.githubassets.com/aa6c9b22d91cd6c6e2f3ec9f3efdfcd476cfaf5cd9cdbd50662cca6433c0b4a1/peternmuller/revanced-morphe-builder"
---

#### ⚠️ Do not download APKs or modules from random websites you find on Google, as they may be dangerous and because providers impersonate ReVanced/Morphe/anddea/Reseam. Please build your application from official sources or use open source builders like this one.

# Welcome to my ReVanced/Morphe Builder!

This ReVanced/Morphe builder generates both APKs and [Magisk](https://github.com/topjohnwu/Magisk)/[KernelSU](https://github.com/tiann/KernelSU) modules with [Morphe](https://github.com/MorpheApp) and [ReVanced Extended by anddea](https://github.com/anddea/revanced-patches) patches for YouTube and YouTube Music. The anddea patches ship as `.reseam` bundles and are applied with the [Reseam](https://github.com/Reseam/reseam) CLI.

> **Warning**
>
> The Reseam CLI only signs with ECDSA P-256 keys, so anddea builds are now signed with a different key (`ks-reseam.p12`) than the older RSA-signed builds. Uninstall the old anddea app before installing a new build, it cannot update over it.

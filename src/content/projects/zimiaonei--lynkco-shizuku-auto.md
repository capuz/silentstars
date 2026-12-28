---
repo: "zimiaonei/lynkco-shizuku-auto"
name: "lynkco-shizuku-auto"
description: "Lynk & Co daily sign-in & post share automation (Android Shizuku APK + Python/Termux)"
originalDescription: "Lynk & Co daily sign-in & post share automation (Android Shizuku APK + Python/Termux)"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/zimiaonei/lynkco-shizuku-auto"
language: "Kotlin"
languages: ["Kotlin", "Python"]
languagePcts: [45, 39]
stars: 22
forks: 18
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-13T12:12:37Z"
lastCommitAt: "2026-12-28T12:16:19Z"
lastReleaseAt: "2026-12-19T06:53:01Z"
status: "thriving"
tags: ["release_machine", "fork_magnet"]
healthScore: 80
undervaluedScore: 54
maintainers: ["github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d213c717e804a8704e8cdc50709e5fddab726dcaf1d02437af246b51ae208873/zimiaonei/lynkco-shizuku-auto"
discussionCount: 1
---

# Lynk & Co Shizuku Auto (Lynk & Co automatic sign-in)

> **Caution**
>
> **Must-read before use · Important risk warnings**
> 1. **Single-device mutually exclusive login risk**: The official Lynk & Co account for the same phone number allows only **one device online** at a time. After you use the **direct protocol solutions** (Android direct protocol mode / all iOS solutions / self-hosted Web server) to complete SMS login or token renewal, it will **kick off** the official Lynk & Co App logged in on this device or other devices, affecting remote vehicle control, Bluetooth key, and digital key. Conversely, logging in again in the official App will also invalidate the protocol endpoint. **For your primary vehicle-control Android phone, prefer “Shizuku screen-control mode” (it never kicks other sessions).**
> 2. **High-risk physical safety warning for remote vehicle control and scheduled trips**: Qingyun Sign (CloudCheck)'s remote vehicle control and “scheduled trip / cloud scheduled redundancy” features are **disabled by default**.

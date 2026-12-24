---
repo: "ajeanney/Ha-CloudEdge-Meari"
name: "Ha-CloudEdge-Meari"
description: "Home Assistant integration for CloudEdge / Meari devices"
readmeQualityOk: true
url: "https://github.com/ajeanney/Ha-CloudEdge-Meari"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["cloudedge", "hacs", "homeassistant", "meari", "cloudplus"]
stars: 39
forks: 33
openIssues: 13
closedIssues: 30
watchers: 2
contributors: 17
recentReleases: 0
createdAt: "2026-03-02T19:32:08Z"
lastCommitAt: "2026-12-24T12:34:50Z"
lastReleaseAt: "2026-05-27T09:32:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 92
undervaluedScore: 54
maintainers: ["ajeanney", "pipesmoker300", "sudocentral"]
openGraphImageUrl: "https://opengraph.githubassets.com/8022d35c9b4b6ab0a86e5e8a048650e55bc78ee23c5adbcf2763422b3f15485e/ajeanney/Ha-CloudEdge-Meari"
---

# CloudEdge / Meari — Home Assistant Integration

A Home Assistant custom integration for battery-powered Wi-Fi cameras built on
the Meari cloud platform.

Meari is the underlying cloud and device platform; CloudEdge is one of its
main consumer-facing apps and services. The integration communicates directly
with the platform and cameras using the VVP / PPStrong P2P video protocol — no
third-party bridge, no Frigate plugin, and no extra container are required.

> ⚠️ **Unofficial.** Not affiliated with CloudEdge, Meari, or any reseller.
> Use at your own risk; cloud APIs can change without notice.

---

## Supported apps

The account profile must match the app used to register the account:

- CloudEdge
- CloudPlus / CloudHome
- ANRAN
- Arenti
- BoifunCam
- COOAU Cam (Android package `com.cooau.smartlife`)
- HeimLife (HeimVision)
- ieGeek
- YesIHome (Android package `com.yesihome.smartlife`)

These apps use the same underlying Meari platform, but the server requires
each app's own identity during login.s

---

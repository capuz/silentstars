---
repo: "JackRushante/SOSRing"
name: "SOSRing"
description: "Android app that forces ringtone for VIP contacts in Silent/DND mode, with peer-to-peer encrypted location sharing and self-hosted auto-updates"
readmeQualityOk: true
url: "https://github.com/JackRushante/SOSRing"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [100]
stars: 35
forks: 4
openIssues: 1
closedIssues: 13
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2026-03-25T10:01:53Z"
lastCommitAt: "2026-12-29T09:34:09Z"
lastReleaseAt: "2026-10-14T09:03:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 45
maintainers: ["JackRushante"]
openGraphImageUrl: "https://opengraph.githubassets.com/e82ed3b799df2e4546ace04a137a92f088d1f79d6dad11d13af6955701ef9f8f/JackRushante/SOSRing"
---

# SOS Ring

**Make calls and messages from VIP contacts audible even in Silent / Vibrate / Do Not Disturb mode.**

SOS Ring is a FOSS Android app that overrides Silent, Vibrate, and Do Not Disturb (which you can instead choose to respect) when you receive a call or supported direct message from a whitelisted VIP contact. After the alert ends, your phone is restored to its exact previous state.

Available on F-Droid.

## Why?

Android 14+ removed per-contact DND exceptions, and there is no built-in way to let specific contacts bypass silent mode. Google restricts `READ_CALL_LOG` on the Play Store, so this kind of app cannot be published there.

SOS Ring solves this with a foreground service that monitors incoming calls and, when a VIP contact calls, plays the ringtone via the ALARM audio stream (the one stream that bypasses DND on every device).

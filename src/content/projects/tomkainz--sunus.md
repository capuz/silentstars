---
repo: "tomkainz/sunus"
name: "sunus"
description: "Sonos Bridge for Android: plays your phone's audio live on Sonos speakers over Wi-Fi, with equalizer, room tuning and a player for local music. Successor to tomkainz/sonos-bridge."
readmeQualityOk: true
url: "https://github.com/tomkainz/sunus"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [98]
topics: ["airplay", "android", "audio-streaming", "kotlin", "music-player", "sonos", "upnp"]
stars: 17
forks: 3
openIssues: 0
closedIssues: 4
watchers: 1
contributors: 2
recentReleases: 5
createdAt: "2026-10-16T19:24:52Z"
lastCommitAt: "2026-12-27T15:28:39Z"
lastReleaseAt: "2026-12-25T19:41:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 73
undervaluedScore: 40
maintainers: ["tomkainz"]
openGraphImageUrl: "https://opengraph.githubassets.com/5ebcdbd9c6642e8d3cb9fd6e75b0b034e74bad044514f5e8002ecbd383f6dd70/tomkainz/sunus"
---

# Sunus

**Sonos Bridge** for Android, successor to [tomkainz/sonos-bridge](https://github.com/tomkainz/sonos-bridge)

An Android app that plays your phone's audio live on a Sonos speaker. The phone acts like a Bluetooth source, except the audio goes over Wi-Fi and no extra computer is involved.

The first Sonos Bridge needed a Linux machine as the Bluetooth receiver. Here the phone does that job itself.

Current release: version 2.1, beta: fixes and a calmer look for 2.0, see [New in 2.1](#new-in-21). On top of streaming the phone's audio it now has an equalizer and room tuning, a player for the music stored on the phone, several speakers at once, Sonos controls, announcements and a new interface: see [New in 2.0](#new-in-20). Most of this was built and tried in the Android emulator against simulated speakers and only partly on real ones: see [What has been tested](#what-has-been-tested). The connections to UPnP, Google Cast and AirPlay speakers (such as HomePod) are still alpha: they may not work on every speaker yet.

## New in 2.1

**Fixed**

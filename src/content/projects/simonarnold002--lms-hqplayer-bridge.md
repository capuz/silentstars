---
repo: "SimonArnold002/LMS-HQPlayer-Bridge"
name: "LMS-HQPlayer-Bridge"
description: "Plugin for Lyrion Music Server to Bridge a player to HQPlayer"
readmeQualityOk: true
url: "https://github.com/SimonArnold002/LMS-HQPlayer-Bridge"
language: "Perl"
languages: ["Perl"]
languagePcts: [65]
stars: 5
forks: 1
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 5
createdAt: "2026-08-29T21:16:50Z"
lastCommitAt: "2026-12-04T19:51:27Z"
lastReleaseAt: "2026-10-01T13:09:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 85
undervaluedScore: 65
maintainers: ["SimonArnold002"]
openGraphImageUrl: "https://opengraph.githubassets.com/00b4e8ba9b9904971a00875adbf723abe1f84c63cd7175fa32df6bd61fbfebaa/SimonArnold002/LMS-HQPlayer-Bridge"
---

# HQPlayer Bridge — LMS Plugin

A plugin for **Lyrion Music Server** that presents each **HQPlayer** instance on your network as a native LMS player. Play to it, pause, seek, set its volume and see its artwork from Material or any control point, while HQPlayer does the upsampling, filtering and modulation exactly as it always has.

It replaces the `squeeze2upnp` UPnP bridge, with **no helper in the playback path and no audio stage of its own**. LMS and HQPlayer are both *pull* engines, so the bridge hands HQPlayer a URL pointing back at LMS and then stays out of the audio path — what crosses it is control messages, over HQPlayer's own XML control API, on one socket. That is why there is no buffer to tune, no transcoder to configure and nothing extra to run for playback.

There is one **optional** helper, for a different job: restarting HQPlayer from LMS, which you need after power-cycling an NAA endpoint. Playback never uses it. See [Restarting HQPlayer from LMS](#restarting-hqplayer-from-lms-optional).

Tested on LMS 9.x against **HQPlayer Embedded 6** feeding an NAA endpoint.

---

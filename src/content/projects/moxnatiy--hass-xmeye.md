---
repo: "Moxnatiy/hass-xmeye"
name: "hass-xmeye"
description: "Home Assistant integration for Xiongmai / XMeye NVRs over the local DVRIP (Sofia) protocol — full-page panel, video wall, low-latency WebCodecs player, archive playback"
readmeQualityOk: true
url: "https://github.com/Moxnatiy/hass-xmeye"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [56, 44]
topics: ["dvrip", "hacs", "hacs-integration", "home-assistant", "nvr", "xiongmai", "xmeye", "sofia-protocol"]
stars: 15
forks: 4
openIssues: 4
closedIssues: 6
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-08-09T18:35:46Z"
lastCommitAt: "2026-12-20T14:52:04Z"
lastReleaseAt: "2026-08-25T07:02:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 87
undervaluedScore: 43
maintainers: ["miami4more", "lucasmesty"]
openGraphImageUrl: "https://opengraph.githubassets.com/99dce67ca5bc8853d7ecd25068da0d824711d234259ad2b4fb60905625743a45/Moxnatiy/hass-xmeye"
fundingLinks: ["KO_FI:https://ko-fi.com/shnal"]
---

# XMeye / Xiongmai NVR for Home Assistant

**A local integration for recorders running Xiongmai firmware —<br>
a live video wall, a scrubbable archive and the recorder's own settings,<br>
with no cloud account and no ONVIF.**

     alt="The video wall: four cameras in a 2×2 layout, with the channel list beside it"
     width="800">

Xiongmai firmware sits inside a great many recorders sold under other names —
XMeye, NetSurveillance, and countless rebadges. Most have no ONVIF and expect
you to use a phone app through a vendor cloud. This integration talks to the
recorder directly instead, in its own **DVRIP** protocol ("Sofia", TCP 34567),
so everything stays on your network.

> Screenshots use placeholder imagery in place of camera video.

---

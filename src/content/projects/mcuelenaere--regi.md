---
repo: "mcuelenaere/regi"
name: "regi"
description: "Regi ― Native macOS client for JetKVM/PiKVM/VNC"
readmeQualityOk: true
url: "https://github.com/mcuelenaere/regi"
language: "Swift"
languages: ["Swift"]
languagePcts: [98]
stars: 12
forks: 3
openIssues: 1
closedIssues: 0
watchers: 3
contributors: 3
recentReleases: 2
createdAt: "2026-05-07T22:40:33Z"
lastCommitAt: "2026-11-28T11:59:19Z"
lastReleaseAt: "2026-11-28T12:13:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 75
undervaluedScore: 43
maintainers: ["mcuelenaere", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/81d676f1103bbe6d0fd2169cdff452873ad38fa442c71edf6afecca5e6d0735a/mcuelenaere/regi"
---

# Regi

A native macOS client for [JetKVM](https://jetkvm.com) and [PiKVM](https://pikvm.org) hardware, plus any standalone VNC (RFB 3.8) server.

## What it is

JetKVM and PiKVM both ship web-based control panels that run in a
browser tab and work fine for casual remote-control. But a browser
can't capture macOS system shortcuts — ⌘Tab, ⌘Space, ⌘Q — so they get
eaten by your Mac instead of reaching the host. Regi is a native macOS
app that fixes this and a handful of other rough edges along the way.

It talks each device's native protocol — JetKVM's WebRTC + JSON-RPC +
HID-RPC, PiKVM's Janus WebRTC video + `/api/ws` input, or RFB 3.8 over
TCP for standalone VNC servers — behind one unified UI; the difference
is in the macOS integration around it.

---
repo: "8none1/idealLED"
name: "idealLED"
description: "Control your iDeal LED lights with Home Assistant"
readmeQualityOk: true
url: "https://github.com/8none1/idealLED"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [80, 20]
topics: ["home-assistant", "homeassistant", "ideal", "led", "custom-component"]
stars: 91
forks: 18
openIssues: 2
closedIssues: 37
watchers: 4
contributors: 7
recentReleases: 8
createdAt: "2023-12-14T08:01:32Z"
lastCommitAt: "2026-12-27T10:36:45Z"
lastReleaseAt: "2026-12-07T17:06:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 53
maintainers: ["8none1", "dmitrkov", "Solarden"]
openGraphImageUrl: "https://opengraph.githubassets.com/c37ada8cd05de77325b15214ee3aadcde04d3c0a8cfae0b348e109c911c8cf76/8none1/idealLED"
---

# iDeal LED control

> **New in 0.1.0: pixel painting 🎄**  Paint your lights one LED at a time from a dashboard card, with breathe and flash on each LED.  It's in the latest release, [v0.1.0](https://github.com/8none1/idealLED/releases/tag/v0.1.0), together with everything this page says is new in 0.1.0.  See [Pixel painting](#pixel-painting) below.

## Supported Models

Lights controlled by the **ideal LED+** app, or the older **iDeal LED** app, that use the TYPE1 or TYPE2 command set: Christmas trees, curtains, strips and garlands (see the table below).

The app also controls some other lights: going by the names in the app's code, ice bars, railings, RGB lights, "AB" lights and a 25 lamp strip.  We know these exist, but we don't know how to talk to them yet (they use different commands, and some a different encryption), so they aren't supported and discovery ignores them.  If you have one and would like it supported, please log an issue; a `btsnoop` capture from an Android phone running the app is the most useful thing to include.

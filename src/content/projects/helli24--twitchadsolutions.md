---
repo: "Helli24/TwitchAdSolutions"
name: "TwitchAdSolutions"
description: "Twitch ad blocking userscript (vaft) for Tampermonkey, Violentmonkey and uBlock Origin. Fork of ryanbr/TwitchAdSolutions with extra fixes. Found a bug? Please open an issue with the [AD DEBUG] console log."
readmeQualityOk: true
url: "https://github.com/Helli24/TwitchAdSolutions"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["adblock", "tampermonkey", "twitch", "twitch-adblock", "ublock-origin", "userscript", "vaft", "violentmonkey"]
stars: 130
forks: 2
openIssues: 0
closedIssues: 8
watchers: 1
contributors: 12
recentReleases: 10
createdAt: "2026-10-28T23:28:34Z"
lastCommitAt: "2027-01-02T10:44:02Z"
lastReleaseAt: "2027-01-02T10:44:07Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 99
undervaluedScore: 35
maintainers: ["Helli24", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/64a61dc34ae13c3284348f48df4d0935c7f2ed133a8ca27892e720019b37a37a/Helli24/TwitchAdSolutions"
---

# TwitchAdSolutions

  Twitch ad blocking with the <b>vaft</b> userscript for Tampermonkey, Violentmonkey and uBlock Origin.<br>
  During ad breaks the stream keeps playing at 360p with sound instead of showing the ads.

> **Note**
>
> **Status (2026-12-03):** On Nov 24–25, Twitch served ads on every backup stream vaft can use (the 360p one included), so ad breaks showed a loading circle until they ended. Since Dec 2 this is rolling out again for some viewers, mostly for the ad when opening a channel. v68.15.0 tries a stream that was ad-free on exactly that ad (`sitePs4Backup`). If you still get a loading circle during ads, please [open an issue](https://github.com/Helli24/TwitchAdSolutions/issues/new) with the `[AD DEBUG]` console log.

Fork of [pixeltris/TwitchAdSolutions](https://github.com/pixeltris/TwitchAdSolutions) (archived). The script code is based on [ryanbr/TwitchAdSolutions](https://github.com/ryanbr/TwitchAdSolutions) v68.5.7 plus the fixes listed below. All update URLs point to this repository.

**Don't combine Twitch specific ad blockers.**

---
repo: "mb26-dev/quiet-tizen-glasshouse"
name: "quiet-tizen-glasshouse"
description: "Glasshouse Home and Home Assistant on a Samsung Tizen TV, built into the Quiet Tizen launcher"
readmeQualityOk: true
url: "https://github.com/mb26-dev/quiet-tizen-glasshouse"
language: "HTML"
languages: ["HTML", "C#"]
languagePcts: [57, 27]
topics: ["hacs", "hacs-integration", "home-assistant", "homeassistant", "samsung", "smart-tv", "tizen"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-29T04:21:33Z"
lastCommitAt: "2026-12-30T11:09:17Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 80
undervaluedScore: 23
maintainers: ["mb26-dev"]
openGraphImageUrl: "https://opengraph.githubassets.com/45b8c0132a345ba87ce3354f1564833787f713b4496bfd3cb0b910c7911cb4fc/mb26-dev/quiet-tizen-glasshouse"
fundingLinks: ["KO_FI:https://ko-fi.com/mb26dev"]
---

The [Glasshouse](https://github.com/rorygallagher2024/glasshouse) home screen, ported from LG webOS to a **Samsung Tizen TV**, running inside the
[Quiet Tizen](https://github.com/jss8649/quiet-tizen) launcher, with Home Assistant built in.

Tested on a Samsung UA75BU8100 (BU8100, Tizen 6.5) with a Fire TV Stick 4K Max on HDMI 2.

## What it does

- **TV dashboard.** A full screen Home Assistant home page: clock and weather, a "now" line that only shows what is going on (doors open, washer progress and minutes left, mail waiting, what the speaker plays, kettle temperature while heating), three cards for energy and bill, parcels and fuel price with a 30 day trend, and four buttons: Fire TV, Cameras, TV Mode and Apps. All data comes from one Jinja template that HA renders, so you decide what goes in. Without a `dash_template` the Glasshouse home below is shown as before.
- **TV Mode.** One button dims the living room down to the TV lights, a second press brings the lights back the way they were (an HA script, example included).
- **Cameras.** A camera page with live MJPEG tiles and a full screen view, through HA's WebRTC Camera integration or go2rtc.

---
repo: "TomBric/stratux-radar-display"
name: "stratux-radar-display"
description: "Display for Stratux Europe Edition, can run standalone"
readmeQualityOk: true
url: "https://github.com/TomBric/stratux-radar-display"
language: "Python"
languages: ["Python"]
languagePcts: [86]
stars: 47
forks: 15
openIssues: 3
closedIssues: 46
watchers: 9
contributors: 3
recentReleases: 0
createdAt: "2020-12-30T10:34:04Z"
lastCommitAt: "2026-12-26T10:27:56Z"
lastReleaseAt: "2021-05-20T18:28:44Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 88
undervaluedScore: 40
maintainers: ["TomBric"]
openGraphImageUrl: "https://opengraph.githubassets.com/c68e8fcc8b3074685ae7e5f93c084b324c574f61ab04b523cc190db37abbfc9c/TomBric/stratux-radar-display"
---

# stratux-radar-display
Implementation of a Radar display for Stratux. Can run on a separate Raspberry (e.g. Zero W or Zero 2 W) or directly with the display attached to your stratux.
Reads the aircraft data from Stratux and displays them on the specified display. You can connect 3 pushbuttons to the device and use them for changing the radar radius, the height difference and sound options. A clock with a stop and lap timer, an automatic flight-time measurement, a g-meter, an artificial horizon, a compass (based on GPS), a VSI display and other features are also implemented.

Current supported displays are:
- Oled Display 1.5 inch (waveshare)
- Epaper Display 3.7 inch (waveshare)
- Epaper Display 1.54 inch (waveshare)
- ST7789 controller based displays (LCD, 240x320 e.g. waveshare or Crystalfontz)

The best user experience is with the epaper-display. They are perfectly readable even in bright cockpits in the sun.

| 3.7 inch Epaper round for 80 mm instrument hole | 3.7 inch Epaper for 80 mm instrument hole |
|-------------------------------------------------|---------------------------------|
|  |  |

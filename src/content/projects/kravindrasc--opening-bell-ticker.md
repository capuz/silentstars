---
repo: "kravindrasc/Opening-bell-ticker"
name: "Opening-bell-ticker"
description: "An LED matrix ticker that displays time/date, stocks/indices, sports scores, and international markets"
readmeQualityOk: true
url: "https://github.com/kravindrasc/Opening-bell-ticker"
language: "C++"
languages: ["C++", "HTML"]
languagePcts: [59, 20]
stars: 14
forks: 1
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 3
recentReleases: 10
createdAt: "2026-12-07T07:19:38Z"
lastCommitAt: "2026-12-29T22:51:21Z"
lastReleaseAt: "2026-12-15T20:00:30Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 78
undervaluedScore: 33
maintainers: ["kravindrasc"]
openGraphImageUrl: "https://opengraph.githubassets.com/38baaa6804f37de98fe9270a4c7a4af6d55a63c3621664dd53504f1c6b38478c/kravindrasc/Opening-bell-ticker"
---

# Opening Bell

Opening Bell is a 64×32 RGB LED ticker that rotates through **stock / index quotes**, the **weather**, the day's **biggest movers**, a **world markets** screen
(which exchanges are open), a **clock** and **live scores** for your teams (NFL, NCAA football, MLB, NBA, NHL). One firmware does both. Each ticker is set up from a
settings page on its own WiFi network: open `http://ticker.local` on any phone or laptop.

## Materials

What one ticker takes, as built:

| Item | Link | Notes |
|---|---|---|
| 64×32 RGB LED panel (Waveshare RGB-Matrix-P2.5-64×32) | [Amazon B0BRBGHFKQ](https://www.amazon.com/dp/B0BRBGHFKQ) | Comes with the HUB75 ribbon cable and power lead. |
| ESP32-S3-N16R8 dev board | [Amazon B0CKXJLP4B](https://www.amazon.com/dp/B0CKXJLP4B) | The controller. |
| 5 V USB-C power supply (optional) | [Amazon B0DPHHX2ZT](https://www.amazon.com/dp/B0DPHHX2ZT) | Any 5 V source works, as long as it supplies **3 A or more**. |
| 8× M3 screws: 4× 16 mm, 4× 8 mm | | To assemble the 3D-printed housing (below). |

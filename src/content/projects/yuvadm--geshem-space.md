---
repo: "yuvadm/geshem.space"
name: "geshem.space"
description: "Let it rain!"
readmeQualityOk: true
url: "https://github.com/yuvadm/geshem.space"
homepage: "https://geshem.space"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [78]
topics: ["hacktoberfest"]
stars: 24
forks: 6
openIssues: 0
closedIssues: 9
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2015-11-05T23:07:27Z"
lastCommitAt: "2026-12-02T09:28:29Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 88
undervaluedScore: 42
maintainers: ["yuvadm"]
openGraphImageUrl: "https://opengraph.githubassets.com/c0ecda337aa935199edf5284d60cefc58e2e32d9ee44d48a7d6fcfb0b6d6d638/yuvadm/geshem.space"
---

# Geshem 🌧️

An interactive rain radar clone running on Mapbox GL, see it live at: [https://geshem.space](https://geshem.space)

Astro serves the site on Cloudflare Workers. A scheduled Worker downloads IMS 4GIS and Composite frames into R2 as `imgs/YYYYMMDD/HHMM/gis.png` and `imgs/YYYYMMDD/HHMM/composite.gif` (UTC). `/imgs/` lists available frames from the last hour for both products. Open `/?hours=3` for a three-hour live view (API: `/imgs/?hours=3`). `/imgs/?date=YYYYMMDD` lists stored frames for a UTC date.

Use the sparkle icon to switch between 4GIS and Composite, and the calendar icon to pick a UTC date and open `/history/YYYYMMDD`. Switching products keeps the same UTC timestamp when possible, or shows the closest available frame. Each product uses its own bounds from the IMS viewer. Composite history is available only for dates with stored Composite frames; the scheduled Worker imports the current IMS feed, not older archives.

## Local development

Use Node.js 22 LTS or newer and install from the lockfile:

```bash
npm ci
npm run dev
```

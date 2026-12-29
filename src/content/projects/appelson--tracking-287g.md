---
repo: "appelson/Tracking_287g"
name: "Tracking_287g"
description: "This repository downloads data from the 287(g) program and organizes it to be used by journalists, advocates, and the public."
readmeQualityOk: true
url: "https://github.com/appelson/Tracking_287g"
language: "HTML"
languages: ["HTML"]
languagePcts: [100]
topics: ["automated", "immigration", "287g"]
stars: 11
forks: 2
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2025-05-19T02:41:32Z"
lastCommitAt: "2026-12-29T22:48:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 63
maintainers: ["appelson"]
openGraphImageUrl: "https://opengraph.githubassets.com/8cf3de677e72d29de8d4129d0b82d5a2343f3502bf743d1fbc3b9f6d6ba1617e/appelson/Tracking_287g"
---

# Tracking 287(g)

This repository downloads data and agreements from the **287(g)** program and organizes them to be used by journalists, advocates, and the public. The scraper runs daily, extracting data from the official [ICE 287(g) page](https://www.ice.gov/identify-and-arrest/287g).

**The data is saved in three main folders:**

- **`agreements/`**: PDFs of all 287(g) agreements between law enforcement agencies and ICE, organized by download date/time, state, and agency.
- **`sheets/`**: Excel files listing participating and pending agencies, as published on the ICE website, organized by download date/time.
- **`archived_data/`**: 287(g) sheets and agreements backfilled from the [Wayback Machine](http://web.archive.org/), covering January 2021 up to when this scraper was created. This fills in *some* of the data missing from the years before this project existed. It is split into `before_2025/` (when ICE published the data as an HTML table on its website) and `after_2025/` (when ICE switched to downloadable `.xlsx` sheets), plus a `raw/` folder holding the HTML captures used to build both.

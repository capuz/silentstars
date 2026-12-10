---
repo: "Velotic-Field/D3RangeChart"
name: "D3RangeChart"
description: "A Thingworx widget that implements a chart that is highly configurable at runtime using D3."
readmeQualityOk: true
url: "https://github.com/Velotic-Field/D3RangeChart"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
topics: ["chart", "thingworx-warehouse", "thingworx-widget"]
stars: 6
forks: 2
openIssues: 2
closedIssues: 0
watchers: 5
contributors: 6
recentReleases: 0
createdAt: "2019-08-19T08:33:52Z"
lastCommitAt: "2026-12-10T18:42:30Z"
lastReleaseAt: "2023-03-29T11:27:07Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 62
undervaluedScore: 29
maintainers: ["abalousek"]
openGraphImageUrl: "https://opengraph.githubassets.com/a86e23958b3ad9e5fd2cc12ad2e7355e3d18a9d627d088802f363d29a080fe4e/Velotic-Field/D3RangeChart"
---

# Intro

A D3-based chart that is highly configurable at runtime.

## Usage

### Binding data for the line chart:
 - **Data**: the data used for drawing the line chart, which can be bound to an infotable. There is no particular requirement for this infotable, other than having a time field for the X axis and one or more value fileds for the Y axis.
 - **XField**: the infotable field that represents the time.
 - **YFields**: a serialized JSON array string which specifies which value fields to use for the line graph. This property is bindable and you can change the number of lines at runtime. For example, for an infotable with the columns `timestamp`, `temperature`, `current`, `speed`, `rpm`, the *YFields* could be:
    - [“temperature”, “current”, “speed”, “rpm”] to show all 4 fields on the graph
    - [“speed”, “rpm”] to show just the speed and rpm fields
 - **YFieldColors** a JSON array that specifies what color each line should be. If you leave it blank, the widget provides default colors for up to 12 lines.

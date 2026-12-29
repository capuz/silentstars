---
repo: "jweber93/tv-calibration"
name: "tv-calibration"
description: "TV display calibration toolkit — web UI + calcore engine + optional AI coaching"
readmeQualityOk: true
url: "https://github.com/jweber93/tv-calibration"
language: "Python"
languages: ["Python"]
languagePcts: [83]
stars: 8
forks: 6
openIssues: 29
closedIssues: 510
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2026-04-05T20:18:38Z"
lastCommitAt: "2026-12-29T05:32:04Z"
lastReleaseAt: "2026-07-12T20:26:56Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 93
undervaluedScore: 73
maintainers: ["jweber93", "dependabot[bot]", "jay23606"]
openGraphImageUrl: "https://opengraph.githubassets.com/dfb81dccd079c56f4578b14dd71cae36b9400b2092ba75f0409b430861d71920/jweber93/tv-calibration"
---

# tv-calibration

**Step-by-step TV calibration from your ColourSpace ZRO measurements.**

[Installation](#installation) &nbsp;•&nbsp; [Quick Start](#quick-start) &nbsp;•&nbsp; [What It Does](#what-it-does) &nbsp;•&nbsp; [Workflow](#calibration-workflow) &nbsp;•&nbsp; [Documentation](#documentation)

A self-hosted web app that walks you through an SDR, HDR10 or Dolby Vision calibration. It imports each CSV that ColourSpace ZRO exports, scores it against the target, and tells you which TV control to move and in which direction. It ends with a before/after report.

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#f3e8ff', 'primaryBorderColor': '#7c3aed', 'primaryTextColor': '#1f1235', 'lineColor': '#8b5cf6', 'edgeLabelBackground': '#f3e8ff', 'clusterBkg': 'transparent', 'clusterBorder': '#8b5cf6', 'titleColor': '#8b5cf6'}}}%%
flowchart LR
    G["Pattern generator<br/>Dogegen or LightSpace Connect"] -->|HDMI| TV["Your TV"]
    TV -->|light| Z["Meter +<br/>ColourSpace ZRO"]
    Z -->|CSV export| A["tv-calibration"]
    A -->|"control + direction"| TV
    A --> R["Report<br/>HTML, PDF, JSON"]
```

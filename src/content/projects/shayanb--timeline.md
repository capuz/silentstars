---
repo: "shayanb/timeline"
name: "timeline"
description: "Lifeline: Interactive web application to create and visualize timelines."
readmeQualityOk: true
url: "https://github.com/shayanb/timeline"
homepage: "https://shayanb.github.io/timeline/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [85]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-04-29T02:29:38Z"
lastCommitAt: "2026-12-25T03:52:12Z"
status: "thriving"
tags: ["funded"]
healthScore: 90
undervaluedScore: 40
maintainers: ["claude", "shayanb"]
openGraphImageUrl: "https://opengraph.githubassets.com/445aa04020b4151b7c975611d02c1544382a83932f86cf10d3ca56e4b4b82800/shayanb/timeline"
fundingLinks: ["GITHUB:https://github.com/shayanb", "BUY_ME_A_COFFEE:https://buymeacoffee.com/pangana"]
---

# Timeline

A local-first app for drawing a life (or project) timeline: periods, milestones and life events in
category lanes, with a map of where the time went. Version 2 is a full rewrite of the original
plain-JavaScript app.

## What it does

- **Timeline view.** Category lanes, range bars, milestones (with an optional emoji), life events as
  lines across every lane, a Today marker, and periods nested inside longer periods. Rows are arranged
  automatically so bars and labels never overlap. Drag to pan, pinch or Ctrl/⌘ + scroll to zoom,
  buttons for zoom, fit and today.
- **Editing.** Tap an event for its details, tap again (or double-click) to edit. Drag the selected bar
  or its ends to change dates. Double-click a lane to add an event on that day. Undo and redo.
- **Dates as you know them.** A date can be a year, a month or a day (`2019`, `2019-06`, `2019-06-15`),
  and a period can be ongoing (`present`).
- **List view.** Everything in date order, grouped by year. The quickest way to find and fix things on
  a phone.

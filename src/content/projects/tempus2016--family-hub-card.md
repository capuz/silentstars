---
repo: "tempus2016/family-hub-card"
name: "family-hub-card"
description: "A Home Assistant Lovelace card for a wall-mounted family tablet: today's schedule per person plus their chores, tap to complete."
readmeQualityOk: true
url: "https://github.com/tempus2016/family-hub-card"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["chores", "custom-card", "family-calendar", "hacs", "home-assistant", "lovelace", "lovelace-card"]
stars: 12
forks: 0
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 2
createdAt: "2026-08-03T04:31:54Z"
lastCommitAt: "2026-12-10T18:45:16Z"
lastReleaseAt: "2026-11-03T09:12:12Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 82
undervaluedScore: 43
maintainers: ["tempus2016", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1321214410/8dc90ef1-2078-4d81-81ad-168d50741af4"
fundingLinks: ["GITHUB:https://github.com/tempus2016", "BUY_ME_A_COFFEE:https://buymeacoffee.com/johnmackinnon"]
discussionCount: 3
---

A Home Assistant Lovelace card for the wall tablet in your kitchen.

---

A Home Assistant Lovelace card that turns a wall-mounted tablet into a
Skylight-style family hub: one card, a rail of screens, a serif-and-sans look
with a pastel tint per person, and everything tappable at child height.

Works with any `calendar.*` and `todo.*` entities. No cloud, no account.
[TaskMate](https://github.com/tempus2016/taskmate) is supported as an enhanced
backend for points, approvals, icons and rewards.

### Today

The first screen on the rail is a glance before leaving the house: for each
person, what they are doing now or next ("In 48 min · School"), what comes
after, any all-day events and how many chores are left; beside them, today's
meals and the next few things coming up this week. Tap a person to open their
Tasks. Set `home: today` to make it the screen the card opens on.

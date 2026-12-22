---
repo: "Dhruv-Sharma29/Visio-Space"
name: "Visio-Space"
description: "Organize ideas, discover patterns, and create meaningful affinity maps collaboratively."
readmeQualityOk: true
url: "https://github.com/Dhruv-Sharma29/Visio-Space"
homepage: "https://visiospace.netlify.app"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [70]
topics: ["affinity-mapping", "brainstorming", "collaboration", "typescript"]
stars: 5
forks: 6
openIssues: 0
closedIssues: 22
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-08-24T09:38:03Z"
lastCommitAt: "2026-12-22T10:41:03Z"
lastReleaseAt: "2026-08-29T17:21:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 95
undervaluedScore: 71
maintainers: ["Dhruv-Sharma29", "Akhil-00001", "HIMU-BUTOLA"]
openGraphImageUrl: "https://opengraph.githubassets.com/7860ff3b97ddff22d362704349dc2c0a414c082fd20cf8609839986b77a931a8/Dhruv-Sharma29/Visio-Space"
---

# VisioSpace

**A free, open-source collaborative whiteboard for student project teams turning user-interview notes into a problem statement, with conflict-free real-time sync and permissions enforced and tested in the database.**

Status: the synthesis flow, sync and database security are built and tested; not deployed yet, and the pilot has not run. 63 tests pass in `npm run release:check`, which CI runs on every push (see the badge). 

- **What it does:** paste your notes, get one card per quote tagged with the interview it came from, group the quotes into themes, vote, and export a one-page synthesis summary for your report or viva.
- **Scope:** an infinite canvas (cards, shapes, connectors, groups, vote dots, comments, version history) that runs locally in the browser, and syncs live between teammates when connected to Supabase.
- **Proof:** unit, sync and database-policy tests, plus a sync benchmark in which the new sync lost 0% of edits where the previous design lost 58–69% ([results](https://github.com/Dhruv-Sharma29/Visio-Space/blob/HEAD/docs/05-sync-benchmarks.md)).

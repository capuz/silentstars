---
repo: "pyranthus-hq/mora"
name: "mora"
description: "Experimental local-first memory CLI for MCP agents: read-only Gmail, calendars, iMessage, and files → cited local context"
readmeQualityOk: true
url: "https://github.com/pyranthus-hq/mora"
language: "Go"
languages: ["Go"]
languagePcts: [95]
topics: ["ai-agents", "cli", "golang", "local-first", "mcp", "memory", "model-context-protocol", "privacy", "sqlite", "calendar"]
stars: 12
forks: 2
openIssues: 45
closedIssues: 107
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-06-10T23:29:36Z"
lastCommitAt: "2026-12-16T09:10:23Z"
lastReleaseAt: "2026-07-31T17:46:10Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 91
undervaluedScore: 47
maintainers: ["AKarode", "nightshift-p22[bot]", "abhikarode"]
openGraphImageUrl: "https://opengraph.githubassets.com/e29e26e2331096f6549ce39fbef7b2827cb4b56910f6a4db9681e6d612646bb8/pyranthus-hq/mora"
---

# Mora

**A shared notebook for you and your AI assistants. You decide what it says.**


AI assistants forget between sessions. A new session can repeat the mistake you corrected yesterday. And the advice you gave last month can go out of date, so an assistant that remembers it may follow old advice.

Mora keeps the notes your assistants should know in plain files on your own computer. You stay in charge of those notes:

- **Check.** An assistant can save a note, but by default Mora marks it as unconfirmed until you review it in your own terminal. Notes that you write or confirm are marked as yours.
- **Date.** Each note records when it was saved. A decision can also carry a "review by" date. After that date, briefs and search results mark the decision as needing review.
- **Replace.** When your advice changes, you write the new version in your terminal. Mora links it to the old note. Searches and briefs then show only the new version. The old note stays in the history, and you can undo the change.

The next assistant that uses Mora in the same project can get the current notes.

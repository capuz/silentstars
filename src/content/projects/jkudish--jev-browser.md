---
repo: "jkudish/jev-browser"
name: "jev-browser"
description: "Browser use using Typesafe's Jev model"
readmeQualityOk: true
url: "https://github.com/jkudish/jev-browser"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [56, 44]
stars: 378
forks: 36
openIssues: 1
closedIssues: 8
watchers: 1
contributors: 6
recentReleases: 10
createdAt: "2026-09-17T19:22:28Z"
lastCommitAt: "2026-11-30T19:33:31Z"
lastReleaseAt: "2026-09-26T23:55:29Z"
status: "thriving"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 94
undervaluedScore: 29
maintainers: ["jkudish", "dependabot[bot]", "scripness"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1374967555/4813b36c-ce72-44b6-b184-7cbb2c62ce09"
fundingLinks: ["GITHUB:https://github.com/jkudish", "CUSTOM:https://stripe.com/@jkudish"]
---

# Jev Browser

Fast and very cheap browser use using TypeSafe's Jev model.

Give jev-browser a task and a URL.

It drives a real headless browser through an MCP server, CLI, or library. TypeSafe's Jev model picks one action per step from the page's clickable, typeable, and selectable elements, and scores how likely it is that the goal is met or the run is stuck. Code owns the loop: budgets, recovery, stop gates. You get the final page, a step trace with confidences, console errors, and a screenshot.

Things it has done on real sites, not demos:

- Navigated Wikipedia from the Coffee article to Espresso in about 4 seconds, for $0.0016.
- Filled a contact form and stopped without submitting it.
- Pulled the price off a live pricing page.
- Returned a full guide page as markdown.
- Produced an accessibility-tree breakdown of a WordPress site.

This is early software. Expect rough edges on harder sites. Issues and pull requests are welcome; see [CONTRIBUTING.md](https://github.com/jkudish/jev-browser/blob/HEAD/CONTRIBUTING.md).

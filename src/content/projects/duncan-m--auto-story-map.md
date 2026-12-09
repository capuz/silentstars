---
repo: "duncan-m/auto-story-map"
name: "auto-story-map"
description: "A real-time embeddable user story map that your AI agents can update as they build out features."
readmeQualityOk: true
url: "https://github.com/duncan-m/auto-story-map"
homepage: "https://autostorymap.com"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [51, 45]
stars: 2
forks: 1
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-19T13:20:33Z"
lastCommitAt: "2026-12-09T12:15:13Z"
lastReleaseAt: "2026-12-09T12:18:26Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 83
maintainers: ["duncan-m", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/09da73d0db66a93cd8585cf00c1e3197efac70fe3a4339f1e3a0d3418eb78944/duncan-m/auto-story-map"
promoted: true
postedAt: "2026-12-07T12:44:21.713Z"
---

# Auto Story Map
Turn an existing repo into a visual product roadmap. See the user journey, what has shipped and what is planned, with links from stories to the pull requests and tests behind them. Your coding agent can draft the first map and help keep it current in the same PRs that ship features.

The board runs inside your app behind your existing sign-in, so there are no extra accounts, and the map exports to JSON for agents, or to Lucidchart, Miro, Visio or a spreadsheet. See [Export the map](#export-the-map).

[Explore the live map](https://autostorymap.com/demo/) · [Map your own repo](#map-your-own-repo)

## Map your own repo

From the root of your project, using Node.js 20 or newer, install Auto Story Map and create the starter files. The local board also needs React and React DOM, both at version 18 or both at version 19. If your project already has a supported pair, use it.

```sh
npm install auto-story-map
# Run this line if your project needs React and React DOM for the preview.
npm install react@19 react-dom@19
npx story-map init
```

---
repo: "PaulGoldschmidt/lines-of-code-history"
name: "lines-of-code-history"
description: "See how the lines of code in your repo changed over time"
readmeQualityOk: true
url: "https://github.com/PaulGoldschmidt/lines-of-code-history"
homepage: "https://loc-history.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-10-27T13:19:11Z"
lastCommitAt: "2026-11-30T19:33:04Z"
lastReleaseAt: "2026-11-30T16:51:08Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 45
maintainers: ["PaulGoldschmidt"]
openGraphImageUrl: "https://opengraph.githubassets.com/213e08d510a89df420bb80e7cda27a34def503a45d415b327ba7d416788b640e/PaulGoldschmidt/lines-of-code-history"
---

# Lines of Code History

See how the lines of code in a GitHub repository changed over time. It is [star-history](https://github.com/star-history/star-history), but for code: give it `owner/repo`, get an SVG chart you can embed in your README, and it keeps itself up to date.

Here is vitejs/vite, served live by [loc-history.com](https://loc-history.com), hand-drawn with `style=sketch` and counted from its first commit with `axis=timeline`:

Several repositories on one chart, in the default clean style, for example express and star-history:

Two ways to use it:

- **Hosted chart, zero setup.** Run the small server (or point at someone's instance) and embed `/svg?repos=owner/repo` like a badge. Data comes from GitHub's statistics API.
- **GitHub Action, no server.** A workflow in your repo renders the chart from the full git history and commits the SVG. Works for repositories of any size and lets you exclude lockfiles or vendored code.

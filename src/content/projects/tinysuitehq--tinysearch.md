---
repo: "TinySuiteHQ/TinySearch"
name: "TinySearch"
description: "Shrink the web for your agents! Token-efficient, fast and fully local web search and research."
readmeQualityOk: true
url: "https://github.com/TinySuiteHQ/TinySearch"
homepage: "https://tinysuite.dev"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 247
forks: 17
openIssues: 6
closedIssues: 26
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-05-13T07:13:00Z"
lastCommitAt: "2026-12-19T09:28:42Z"
lastReleaseAt: "2026-07-16T18:11:44Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 93
undervaluedScore: 30
maintainers: ["MarcellM01", "dependabot[bot]", "dvystrcil"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1237429296/d3d79fb0-462c-45e6-b430-50a1d8f4694d"
discussionCount: 3
---

# TinySearch

**Spend tokens on answers, not webpages.**

Part of [TinySuite](https://tinysuite.dev). Comes built in to [TinyWebUI](https://github.com/TinySuiteHQ/TinyWebUI), and works with any MCP client.

**[Read the documentation → tinysuite.dev/docs/tinysearch](https://tinysuite.dev/docs/tinysearch/)**

---

TinySearch is the web-research layer of [TinySuite](https://tinysuite.dev), a set of small, local-first tools that make agents spend tokens on useful work rather than overhead. It searches the web, reads the best pages, removes low-value content, and returns compact evidence with source URLs, so your model receives the useful passages instead of paying to process entire webpages.

It is retrieval, not summarization: every returned chunk is the original page text, unedited and still attached to its URL, so what you cite is what the page actually said. In a benchmark against a plain search-then-fetch agent reading the same pages, it sent 64% fewer tokens to the model ([docs/token-savings.md](https://github.com/TinySuiteHQ/TinySearch/blob/HEAD/docs/token-savings.md)).

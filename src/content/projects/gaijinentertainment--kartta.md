---
repo: "GaijinEntertainment/kartta"
name: "kartta"
description: "The last code intelligence tool your agents will need: a code graph engine and MCP server for 24 languages."
readmeQualityOk: true
url: "https://github.com/GaijinEntertainment/kartta"
homepage: "https://crates.io/crates/kartta-mcp"
language: "Rust"
languages: ["Rust"]
languagePcts: [90]
stars: 21
forks: 5
openIssues: 338
closedIssues: 630
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-08-09T08:51:42Z"
lastCommitAt: "2026-12-07T13:46:41Z"
lastReleaseAt: "2026-12-02T19:51:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 93
undervaluedScore: 52
maintainers: ["xobotyi", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6eb3f3da01c608346e3bd51d21ff085db469a0ae22722d9f228bf1afdb2e8966/GaijinEntertainment/kartta"
discussionCount: 0
---

Agents read text well and navigate code badly. Text is all they get: to learn who calls a function, an agent searches
for its name, reads every file that matches, and tells the calls from the comments, the strings and the namesakes by
itself. That is inefficient, to say the least: the agent pays with a context full of source for an answer a code graph
holds as one edge. It is all the more so because nothing here is new, and the problem itself was solved long ago.

kartta solves that once, for every language. One walk indexes a repository and builds a code graph for each supported
language in it, so a repository of many languages answers through one set of tools: where a symbol is defined, who calls
it and what it calls, where it is used, what implements a type, which files include a file, and what an edit reaches,
beside path and content search.

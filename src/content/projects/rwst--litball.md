---
repo: "rwst/LitBall"
name: "LitBall"
description: "Multiplatform desktop app  for systematic literature collection."
readmeQualityOk: true
url: "https://github.com/rwst/LitBall"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [99]
topics: ["kotlin-compose", "literature-search", "academic-graph", "kotlin-jvm", "snowballing", "kotlin-desktop", "jetpack-compose-desktop", "scientific-papers", "search-engine"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2023-03-21T16:35:08Z"
lastCommitAt: "2026-12-28T12:11:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 52
maintainers: ["rwst"]
openGraphImageUrl: "https://opengraph.githubassets.com/4c46b25913600550de162f8e6a83e4fdf42cb0b6b84db947a77c49a244d1b7b3/rwst/LitBall"
---

# LitBall
LitBall is a JVM desktop app for systematic literature collection, using the Semantic Scholar or OpenAlex academic graph.
LitBall offers several search methods: expression search, snowballing, interleaved snowballing, and similarity search. 
With snowballing, it facilitates the creation and maintenance of systematic literature collections on specific topics. Search rounds, starting with a small set of initial papers, expand to all references and citations, intertwined with filtering using different filters. LitBall saves the state of these processing steps in a local database and all retrieved graph data. Output can be visualized or exported as a database for import in any spreadsheet.

Please see https://litball.readthedocs.io/ for the documentation.

**Note: LitBall works without a Semantic Scholar API key, but slowly: without a key all users share one rate limit, so LitBall often has to wait and retry. Applying for a (free) API key is recommended, go to https://www.semanticscholar.org/product/api#api-key-form.**

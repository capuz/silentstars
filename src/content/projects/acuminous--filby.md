---
repo: "acuminous/filby"
name: "filby"
description: "A framework for temporal reference data"
readmeQualityOk: true
url: "https://github.com/acuminous/filby"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [52, 37]
stars: 6
forks: 1
openIssues: 21
closedIssues: 276
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2023-12-25T09:36:17Z"
lastCommitAt: "2026-12-27T16:43:13Z"
lastReleaseAt: "2024-01-24T23:04:41Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 79
maintainers: ["cressie176"]
openGraphImageUrl: "https://opengraph.githubassets.com/1b114767479e1ce085d16a30732b0875f3268a3eeea07be49bb18df64f7cf48a/acuminous/filby"
---

# Filby

Filby is a suite of tools for managing reference data that changes over time, such as prices, tax rates and product catalogues. Each change takes effect on a specified date and time. Previous values are retained after they are replaced, so an application can read the data at any point in time, past, present or future.

Two typical uses are:

- *A product information management (PIM) system.* Product catalogues and price lists are kept in your repository, published on a date and served to every channel. A hook sends each change to a CMS as soon as it is loaded into Filby, and schedules it for publication on its effective date.
- *External reference data.* Data is decided and published by someone outside the organisation, such as tax rates, regulatory limits, bank holidays or a supplier's price list. It is often published only as a web page, a PDF or an announcement, with no feed to subscribe to. Load each change when it is announced, with the date it takes effect. Applications can then retrieve the values that apply on any given date.

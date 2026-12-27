---
repo: "NWUCA/NWU.ICU"
name: "NWU.ICU"
description: "Course review website"
originalDescription: "课程评价网站"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/NWUCA/NWU.ICU"
homepage: "https://nwu.icu"
language: "TypeScript"
languages: ["TypeScript", "Rust", "Vue"]
languagePcts: [31, 29, 22]
topics: ["django"]
stars: 22
forks: 7
openIssues: 1
closedIssues: 6
watchers: 5
contributors: 8
recentReleases: 0
createdAt: "2020-12-27T18:38:16Z"
lastCommitAt: "2026-12-27T16:43:12Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 97
undervaluedScore: 66
maintainers: ["MooWantFree"]
openGraphImageUrl: "https://opengraph.githubassets.com/c0fe65795dc7c2e1115824c7fc78af9da8a9efa55c8ba2b23fc42946cd117d75/NWUCA/NWU.ICU"
---

# NWU.ICU

NWU.ICU is a course review and resource-sharing platform for students and faculty of Northwestern University. You can look up past reviews by course or teacher, preview courseware online, download materials in bulk, and anonymously contribute your own notes.

[Visit the site](https://nwu.icu/) · [Usage guide](https://github.com/NWUCA/NWU.ICU/blob/HEAD/frontend/README.md#使用) · [Run locally](#本地运行) · [Server deployment](#服务器部署) · [Contributing](#参与开发)

## Running locally

Local development requires Docker (with the Compose plugin), Node.js 22, and pnpm 9. Docker Compose starts the [Rust backend](https://github.com/NWUCA/NWU.ICU/blob/HEAD/backend/) and PostgreSQL 17, and Vite starts the [Vue 3 frontend](https://github.com/NWUCA/NWU.ICU/blob/HEAD/frontend/). Materials are stored in a local directory by default, so no object storage configuration is needed.

The following steps apply to a fresh development environment. The development services automatically run migrations and initialize the database on startup. If you have run this project before, first [check existing data and mount paths](https://github.com/NWUCA/NWU.ICU/blob/HEAD/docs/development.md#复用旧开发数据).

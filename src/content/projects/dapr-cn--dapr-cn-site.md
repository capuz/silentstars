---
repo: "dapr-cn/dapr-cn-site"
name: "dapr-cn-site"
description: "Content of the Dapr China community website"
originalDescription: "Dapr中国社区网站内容"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/dapr-cn/dapr-cn-site"
homepage: "https://cn.dapr.io"
language: "JavaScript"
languages: ["JavaScript", "Astro"]
languagePcts: [52, 29]
stars: 14
forks: 3
openIssues: 0
closedIssues: 2
watchers: 3
contributors: 7
recentReleases: 0
createdAt: "2022-06-23T03:12:16Z"
lastCommitAt: "2026-12-29T17:47:31Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 65
maintainers: ["newbe36524"]
openGraphImageUrl: "https://opengraph.githubassets.com/a48d1541dc26dc1a52b33dc37f9a1b8891e09d9251a0f6f657a20e63f9be02e6/dapr-cn/dapr-cn-site"
---

# [Dapr China Community](https://cn.dapr.io)

The website of the Dapr Chinese community, built with [Astro](https://astro.build), the [Starlight](https://starlight.astro.build) theme and [Pagefind](https://pagefind.app).

The site was migrated from Hugo. Its content, URLs and feeds are unchanged; see `scripts/hugo-urls.txt` for the list of URLs it must keep serving. The standalone pages of the Hugo site (介绍 [Introduction], 会议 [Meetings], 翻译 [Translations] and their sub-pages, 成员 [Members]) are now tag archives or existing pages, so their URLs were removed from that list on purpose. Likewise, the Chinese-path URLs of tags and authors were retired: `scripts/retired-urls.txt` maps each one to its ASCII replacement, for redirects on the host.

## Requirements

- Node.js 24
- pnpm, enabled with corepack. The version comes from `packageManager` in `package.json`.

Go and Hugo are not needed.

## Install

```bash
corepack enable
pnpm install
```

## Develop

```bash
pnpm run dev
```

The dev server runs at <http://localhost:4321> and reloads when you save a file. It does not load analytics.

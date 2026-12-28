---
repo: "TimeTrapzz/zotero-ccf-info"
name: "zotero-ccf-info"
description: "Zotero plugin for quick access to paper CCF rating, conference/journal, and citation count."
readmeQualityOk: true
url: "https://github.com/TimeTrapzz/zotero-ccf-info"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
stars: 77
forks: 11
openIssues: 3
closedIssues: 16
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2024-09-22T11:22:43Z"
lastCommitAt: "2026-12-28T07:57:19Z"
lastReleaseAt: "2025-03-10T05:56:27Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 85
undervaluedScore: 32
maintainers: ["TimeTrapzz", "dependabot[bot]", "sarendis56"]
openGraphImageUrl: "https://opengraph.githubassets.com/3af4c078436d9e494c4f523863018b1539aad3229180cbecfb65312d08eca421/TimeTrapzz/zotero-ccf-info"
---

# Zotero CCF Info

This is a plugin for easily obtaining the ccf rating of a paper, the corresponding conference/journal and the number of citations in [Zotero](https://www.zotero.org/).

> **Important**
>
> **Maintenance notice:** I no longer use Zotero myself. This project is now
> maintained entirely by OpenAI Codex on a best-effort basis. I no longer
> personally test each release in Zotero. Reproducible bug reports and community
> contributions are welcome.
>
> **维护说明：** 由于本人已不再使用 Zotero，本项目现由 OpenAI Codex 全权负责日常维护，
> 本人不再亲自测试每次发布。维护以尽力而为为原则，欢迎提交可复现的 Bug 和 PR。

# Usage

You can obtain the CCF information of the corresponding paper by selecting one or more entries and clicking "Get CCF Info" in the right-click menu.

# Citation counts / 引用次数

CCF lookups send the paper title to the [DBLP publication search API](https://blog.dblp.org/2026/12/16/introducing-our-new-dedicated-home-for-automated-api-access-to-dblp/).
The plugin matches the title against up to 200 hits and looks up the venue
in its local CCF catalog. Batch updates run one paper at a time.

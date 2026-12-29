---
repo: "jasoncheng7115/jt-glogarch"
name: "jt-glogarch"
description: "A complete log archiving and restoration solution designed for Graylog Open. -  為 Graylog Open 打造的完整 log 歸檔與還原方案。"
readmeQualityOk: true
url: "https://github.com/jasoncheng7115/jt-glogarch"
homepage: "https://jasoncheng7115.github.io/jt-glogarch/"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [59, 32]
topics: ["archive", "audit", "graylog", "log", "siem"]
stars: 33
forks: 8
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2026-04-08T16:06:21Z"
lastCommitAt: "2026-12-29T05:30:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 41
maintainers: ["jasoncheng7115"]
openGraphImageUrl: "https://opengraph.githubassets.com/274c22b3dd5126b320dd459e7ece619fec091f93767979fa8d6868e9d5543437/jasoncheng7115/jt-glogarch"
---

# jt-glogarch v1.63.0

**Language**: **English** | [繁體中文](https://github.com/jasoncheng7115/jt-glogarch/blob/HEAD/README-zh_TW.md) | [日本語](https://github.com/jasoncheng7115/jt-glogarch/blob/HEAD/README-ja.md)  
**Website**: <https://jasoncheng7115.github.io/jt-glogarch/>

**Graylog Open Archive** — Archive & restore logs for Graylog Open (6.x / 7.x)

Graylog Open does not include the Archive feature available in the Enterprise edition.
**jt-glogarch** fills this gap by providing a complete log archival and restoration
toolkit, supporting **two export modes**:

1. **Graylog REST API** — Standard, works with any Graylog Open install
2. **OpenSearch Direct** — Bypasses Graylog and queries OpenSearch directly (~5× faster)

It exports logs to compressed archives (`.json.gz`) with SHA256 integrity verification,
and can restore them back into any Graylog instance via GELF (UDP / TCP).

> **Author:** Jason Cheng ([Jason Tools](https://github.com/jasoncheng7115))
> **License:** AGPL-3.0-or-later

---

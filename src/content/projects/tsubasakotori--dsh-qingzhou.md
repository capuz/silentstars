---
repo: "TsubasaKotori/dsh-qingzhou"
name: "dsh-qingzhou"
description: "Zero-intrusion performance guard plugin for DeepSeek Harness 0.3+: read-only diagnostics, reversible cold archiving, pure CSS rendering optimization; does not tamper with chat DOM, does not lose any data."
originalDescription: "面向 DeepSeek Harness 0.3+ 的零侵入性能护航插件：只读诊断、可逆冷归档、纯 CSS 渲染优化；不篡改聊天 DOM，不丢失任何数据。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/TsubasaKotori/dsh-qingzhou"
homepage: "https://github.com/TsubasaKotori/dsh-qingzhou#readme"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
topics: ["cold-archive", "deepseek-harness", "diagnostics", "dsh", "dsh-plugin", "performance"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-12-14T07:31:02Z"
lastCommitAt: "2026-12-21T19:45:51Z"
lastReleaseAt: "2026-12-21T19:51:00Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 59
maintainers: ["unifilitence", "TsubasaKotori"]
openGraphImageUrl: "https://opengraph.githubassets.com/4402bda37e58f51dc213eb37894c4ac10f2c142ea4475bd35d89a63c2192a436/TsubasaKotori/dsh-qingzhou"
---

`engines.dsh: >=0.3.0-alpha.1 <0.4.0-0`（Verified line, adapted with updates as new DSH versions are released） · Pure add-on · Read-only diagnostics first · Rendering optimizations can be turned off and reverted

---

## What it can do for you

- **Slim down the sidebar**: Safely move overly old or oversized history sessions to a cold archive directory. It only moves them, never deletes them, and they can be restored in place with one click when needed. Sessions active within the last 10 minutes are automatically skipped, so they won't be moved by mistake.
- **Find the real cause of lag**: Click "Run health check now" to read-only check total DOM, message row count, average nodes per row, the share of the 10 longest rows, the share of chat rows, and a 5-second long-task blocking sample. Then click "Node composition diagnosis" to confirm what is occupying your render tree, broken down by top-level message rows / nested tool group rows / number of `<pre>` elements / number of HOC collapses.

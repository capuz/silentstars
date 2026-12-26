---
repo: "wlyaaaaa/WeChatDirect"
name: "WeChatDirect"
description: "Read-only local WeChat context and export tools for Windows"
originalDescription: "Read-only local WeChat context and export tools for Windows"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/wlyaaaaa/WeChatDirect"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-30T10:54:32Z"
lastCommitAt: "2026-12-26T23:44:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 47
maintainers: ["wlyaaaaa"]
openGraphImageUrl: "https://opengraph.githubassets.com/e02a7acc0ed18689846a17023ea57369295d9226ef26f204b6aaf940e0d8ea15/wlyaaaaa/WeChatDirect"
---

# WeChatDirect

- **What is this:** Reads a short context from a specified chat or Moments on desktop WeChat, and saves a reading package or archive for the named target. After you explicitly specify the account and target, it can also send and receive messages on a per-use basis.
- **How do I use it:** Tell the AI which account, contact or group to look at, plus the time or keywords. For commands and local configuration, see the [Usage Guide](https://github.com/wlyaaaaa/WeChatDirect/blob/HEAD/docs/USAGE.md).
- **How do I know it's working:** Results state the read scope and any gaps in messages or media. Exported files can be checked with `verify-export`.
- **How I'm alerted when something breaks:** Two checks run each night. The first checks the runtime environment and dependencies, and the second checks whether local message counts can be tallied. Each has its own result, and the count can still fail even when the environment is healthy. A successful count does not prove that message sending and receiving, archives, and media are all working. If you run into these problems, tell the AI directly.

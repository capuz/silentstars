---
repo: "Sunset-Bound/dsh-workbuddy-trae-hub"
name: "dsh-workbuddy-trae-hub"
description: "DeepSeek Harness Channel Hub · WorkBuddy + Trae multi-account management, streaming performance monitoring and session scheduling"
originalDescription: "DeepSeek Harness 渠道中心 · WorkBuddy + Trae 多账号管理、流式性能监控与会话调度"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Sunset-Bound/dsh-workbuddy-trae-hub"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["dsh-plugin"]
stars: 11
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-13T08:41:59Z"
lastCommitAt: "2026-12-27T07:45:28Z"
lastReleaseAt: "2026-12-19T10:40:06Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 48
maintainers: ["Sunset-Bound"]
openGraphImageUrl: "https://opengraph.githubassets.com/41409ed3ab75514f85f9e429bf209d0a920abb980bcf6c48c6d2300cfd1798fd/Sunset-Bound/dsh-workbuddy-trae-hub"
---

# DSH Channel Hub 1.4.8-rc.3

A local channel hub for DeepSeek Harness that manages WorkBuddy and Trae in one place. It keeps the plugin package name `dsh-channel-hub`, the runtime identifier `dsh-connect`, and the version 1 registry. Unofficial community project, distributed under the MIT license.

## 1.4.8-rc.3 Release Candidate

The Trae task gateway allows consecutive requests to reuse a connection within 2 seconds. When five batches of tool calls are reached, earlier tool outputs that exceed the 48 KiB soft limit are truncated to keep the head and tail, with an omission marker; the two most recent batches are kept in full. The original session is unchanged. To keep the full history, set DSH_HUB_CONTEXT_MODE=strict.

Compatible with DSH 0.4.0-rc.1. The Trae task channel reuses idle connections less often and retries once only when connection establishment is confirmed to have failed. The first-output wait defaults to 240 seconds. Passed local host isolation tests; not yet verified with real account long conversations.

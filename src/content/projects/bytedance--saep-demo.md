---
repo: "bytedance/SAEP-demo"
name: "SAEP-demo"
description: "SAEP protocol demo (Doubao Phone Assistant)"
originalDescription: "SAEP protocol demo (豆包手机助手)"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/bytedance/SAEP-demo"
language: "Java"
languages: ["Java"]
languagePcts: [100]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-09-15T07:43:33Z"
lastCommitAt: "2026-12-26T10:29:56Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 55
undervaluedScore: 14
maintainers: ["hhhwwwuuu"]
openGraphImageUrl: "https://opengraph.githubassets.com/b8804d931f8eda2f4418b5cb121b689601b70096a787a1cffb3011413ebf9d37/bytedance/SAEP-demo"
---

# SAEP Demo

Language: **[English](https://github.com/bytedance/SAEP-demo/blob/HEAD/README.md)** | [简体中文](https://github.com/bytedance/SAEP-demo/blob/HEAD/README.zh-CN.md)

Copyright (c) 2026 ByteDance Ltd. and/or its affiliates.

Licensed under the Apache License, Version 2.0. See [LICENSE](https://github.com/bytedance/SAEP-demo/blob/HEAD/LICENSE).

## SAEP Overview

SAEP means **Screen Automation Execution Protocol**. In this demo, SAEP is treated as a platform integration surface for three app-side purposes:

- Declare an application protection policy that constrains screen automation.
- Inspect the identities of trusted Agents registered on the device.
- Verify the app's own operation history through local audit-log queries.

## Demo Scope And Security Constraints

The demo only:

- Reads the SAEP enablement switch.
- Declares and previews a packaged static policy.
- Builds and submits a dynamic policy for its own package, `com.example.saepdemo`.
- Queries caller-owned audit logs with optional filters.
- Lists trusted Agent UUIDs and queries one Agent detail by UUID.
- Receives Agent operation broadcasts addressed to this app and displays in-memory history.

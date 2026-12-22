---
repo: "ddGuo/workbuddy-hub"
name: "workbuddy-hub"
description: "WorkBuddy multi-account auto-switching, multi-task aggregation, no lost context, unlimited quota top-ups"
originalDescription: "WorkBuddy 多账号自动切换，多任务聚合，不丢上下文，无限续杯"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/ddGuo/workbuddy-hub"
language: "Rust"
languages: ["Rust"]
languagePcts: [73]
stars: 8
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-22T02:10:59Z"
lastCommitAt: "2026-12-22T09:38:18Z"
lastReleaseAt: "2026-10-25T03:15:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 77
undervaluedScore: 54
maintainers: ["ddGuo"]
openGraphImageUrl: "https://opengraph.githubassets.com/7e31178cc3e067592d87cbee6a36e2c1e89b1f05eaf7d848d209211ec11dba32/ddGuo/workbuddy-hub"
---

# workbuddy-hub

**Simplified Chinese** | [English](https://github.com/ddGuo/workbuddy-hub/blob/HEAD/README.en.md)

**[Download installer](https://github.com/ddGuo/workbuddy-hub/releases/latest)** (Windows 10 1803+)

Gathers tasks scattered across multiple WorkBuddy accounts into a single list, and switches the account the client is logged into with one click when needed;
it also takes over the daily sign-in you would otherwise click through by hand.

## What it solves

| Pain point | How hub handles it |
|---|---|
| Tasks scattered across 9 accounts, client only shows one at a time | Read-only aggregation of sessions from all accounts, grouped by account / time |
| Switching accounts means logging out and back in, and afterward you can't find the original tasks | Log out → write credentials → consolidate → restart, in one click; original ownership can be rolled back |
| **After switching accounts, tasks and conversations are broken** | **After switching to a new account, all tasks remain in the list, and opening one shows the full conversation** |

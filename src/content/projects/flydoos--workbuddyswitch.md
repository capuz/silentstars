---
repo: "flydoos/WorkBuddySwitch"
name: "WorkBuddySwitch"
description: "WorkBuddySwitch is a helper tool for WorkBuddy. It enables one-click login switching across multiple WorkBuddy accounts, and it also enables sharing of local project and task data across multiple accounts (making it easy for the desktop/mobile version of WorkBuddy to continue executing the same task)."
originalDescription: "WorkBuddySwitch 是一款 WorkBuddy 辅助工具，它可以实现 WorkBuddy 多账号一键登录切换，也可以实现多账号本地项目任务数据共享（方便电脑版/手机版WorkBuddy继续执行相同任务）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/flydoos/WorkBuddySwitch"
language: "Python"
languages: ["Python"]
languagePcts: [95]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-12-22T06:18:27Z"
lastCommitAt: "2026-12-25T03:51:45Z"
lastReleaseAt: "2026-12-23T11:20:41Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 21
maintainers: ["flydoos"]
openGraphImageUrl: "https://opengraph.githubassets.com/8e46dec7af48e0947f1643afc6743d3729416b12eb3300eb138ff486497faf4f/flydoos/WorkBuddySwitch"
---

# 👀 WorkBuddySwitch

WorkBuddySwitch is a helper tool for WorkBuddy. It enables one-click login switching across multiple WorkBuddy accounts, and it also enables sharing of local project and task data across multiple accounts (making it easy for the desktop/mobile version of WorkBuddy to continue executing the same task). The WorkBuddy desktop app itself has no multi-account capability. This tool switches the `auth` login-state directory and rewrites `user_id` in the database, so you can **switch between multiple WorkBuddy accounts with one click** on a single machine, and by default **projects and task data are shared across all accounts**.

- No repeated logins: switching accounts only repoints the `auth` directory, completing in seconds
- No fragmented data: by default, session/project `user_id` values are unified to the current account, so every account sees the same data
- Optional isolation: a single toggle reverts to "switch login state only, with each account's data independent"

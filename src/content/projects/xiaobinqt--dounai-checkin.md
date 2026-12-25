---
repo: "xiaobinqt/dounai-checkin"
name: "dounai-checkin"
description: "😋😋豆豆豆奶😎 Automatic daily check-in"
originalDescription: "😋😋豆豆豆奶😎每天自动签到"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/xiaobinqt/dounai-checkin"
language: "Java"
languages: ["Java", "Swift"]
languagePcts: [55, 45]
stars: 16
forks: 2
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 1
recentReleases: 9
createdAt: "2023-04-17T02:16:46Z"
lastCommitAt: "2026-12-25T03:54:53Z"
lastReleaseAt: "2026-10-05T04:06:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 50
maintainers: ["xiaobinqt"]
openGraphImageUrl: "https://opengraph.githubassets.com/8ac14e8c400ca633700238e36d31f352329bf811101cef9a26dc29e47316e234/xiaobinqt/dounai-checkin"
---

# 豆奶自动签到

Attempts check-in daily at Beijing time, with Bark and email notifications supported. Choose one deployment method.

| Run method | Use case | Login state |
| --- | --- | --- |
| [GitHub Actions](#github-actions) | No server of your own needed; starts a headless Chrome once a day | Uses Secrets in a private repository; update manually when they expire |
| [Docker Compose](#在-ecs-上部署) | Runs persistently on ECS or another Linux server | Keeps the session alive every 3 hours and automatically saves the refreshed Cookie |

Development happens on the `main` branch by default. The retained script branch is [script-checkin](https://github.com/xiaobinqt/dounai-checkin/tree/script-checkin). The Android and iOS apps are kept on the [app branch](https://github.com/xiaobinqt/dounai-checkin/tree/app).

> **Only enable one scheduled task per account.** When migrating from another deployment, first check the original containers, crontab, private repository workflows, and phone auto check-in to avoid duplicate submissions.

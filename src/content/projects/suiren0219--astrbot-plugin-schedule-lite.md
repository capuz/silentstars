---
repo: "suiren0219/astrbot_plugin_schedule_lite"
name: "astrbot_plugin_schedule_lite"
description: "AstrBot Schedule Lite: multi-source import, group member status, leave requests and class swaps, public holiday schedule adjustments, and WebUI console"
originalDescription: "AstrBot 课表 Lite：多来源导入、群友状态、请假调课、节假日调休与 WebUI 控制台"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/suiren0219/astrbot_plugin_schedule_lite"
language: "Python"
languages: ["Python"]
languagePcts: [87]
topics: ["astrbot", "astrbot-plugin", "python", "qqbot", "schedule", "timetable"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-10-26T13:57:38Z"
lastCommitAt: "2026-12-31T11:24:59Z"
lastReleaseAt: "2026-12-23T12:49:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 50
maintainers: ["suiren0219"]
openGraphImageUrl: "https://opengraph.githubassets.com/e1b5844178acede2920e92152d94ae4cf1e6078ea9c3603485eee1be08c6f2e5/suiren0219/astrbot_plugin_schedule_lite"
---

# Schedule Lite (astrbot_plugin_schedule_lite)

Repo: <https://github.com/suiren0219/astrbot_plugin_schedule_lite> ·
Feedback: <https://github.com/suiren0219/astrbot_plugin_schedule_lite/issues>

[Changelog](https://github.com/suiren0219/astrbot_plugin_schedule_lite/blob/HEAD/CHANGELOG.md) · Current source version `v26.12.23` (refer to `metadata.yaml`; the source changelog and GitHub Release are recorded separately)

> **Maintenance status**: Only bug fixes going forward. No new features will be added.

An independent AstrBot implementation of BLBot-style timetable functionality, designed for deployment in **QQ groups**. Each group member sends the `.ics` file exported from their timetable app, a share code, or a link to the bot to complete binding. Afterward, anyone can check in the group who is in class, who is on leave, and who has no class today. The focus is on **import**: data exported from different timetable apps is unified into "week number + weekday + start and end times", then deduplicated and merged, with class-period timings filled in and anomalies flagged.

---
repo: "wzyyyyyyy/JLUiCourse"
name: "JLUiCourse"
description: "Course-selection software for Jilin University, with a GUI"
originalDescription: "吉林大学抢课软件，有GUI"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/wzyyyyyyy/JLUiCourse"
language: "C#"
languages: ["C#"]
languagePcts: [96]
stars: 109
forks: 10
openIssues: 0
closedIssues: 5
watchers: 1
contributors: 4
recentReleases: 1
createdAt: "2024-05-03T09:41:17Z"
lastCommitAt: "2026-12-30T12:54:31Z"
lastReleaseAt: "2026-12-30T13:41:37Z"
status: "thriving"
tags: []
healthScore: 75
undervaluedScore: 31
maintainers: ["hZsFN", "wzyyyyyyy"]
openGraphImageUrl: "https://opengraph.githubassets.com/46d0d268d8d008298754109174b9f9f17d8566e79b5a2d4ea5c764a995c67bba/wzyyyyyyy/JLUiCourse"
---

# JLUiCourse

> Locally optimized build (2026-12-25, based on 8f33337 of wzyyyyyyy/JLUiCourse, unofficial). Usage and offline comparison for this branch are described below; the upstream badges, installation packages, and screenshots below do not represent this build.

## Optimized Build Usage and Verification

2026-12-29 batch selection fix: before login, uncheck "Auto-select batch"; after successful login, select the batch manually. If a batch already exists and is idle, uncheck it to open the selection dialog immediately. Closing the dialog does not switch the batch; you can reopen it with "Switch batch". Stop tasks before scheduled waiting or during course selection.

After fully extracting the standalone Windows x64 package, run `iCourse.exe`. This program connects to the real course-selection system and should only be used where school rules allow it. Only the test suite uses in-memory simulated responses. Verify the batch and all favorites first; the priority teaching-class ID only changes order and does not exclude other favorites. Do not run two versions at the same time.

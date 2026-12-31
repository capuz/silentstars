---
repo: "KDE/kholidays"
name: "kholidays"
description: "KHolidays: Library to assist determining when holidays occur"
readmeQualityOk: true
url: "https://github.com/KDE/kholidays"
homepage: "https://invent.kde.org/frameworks/kholidays"
language: "C++"
languages: ["C++"]
languagePcts: [95]
stars: 20
forks: 17
openIssues: 0
closedIssues: 0
watchers: 4
contributors: 101
recentReleases: 0
createdAt: "2015-09-18T11:57:36Z"
lastCommitAt: "2026-12-31T10:46:00Z"
status: "thriving"
tags: ["legacy_hero", "funded", "fork_magnet"]
healthScore: 77
undervaluedScore: 70
maintainers: ["nicolasfella", "winterz", "gruenich"]
openGraphImageUrl: "https://opengraph.githubassets.com/c2d1e9547d94055aeaaeb83a786d6e7d2a0afc39516d7bcdb46814fcc78f33e5/KDE/kholidays"
fundingLinks: ["GITHUB:https://github.com/KDE", "CUSTOM:https://kde.org/community/donations/"]
---

# KHolidays

Dates for holidays and other special events

## Introduction

This library provides a C++ API that determines holiday and other
special events for a geographical region.

## Testing New Holiday Files

* Put the new file in place under holidays/plan2.
* Edit the holidays/holidays.qrc file accordingly.

```shell
% cd <builddir>
% cmake --install . && QT_LOGGING_RULES="*.debug=true" ./bin/testholidayregion -maxwarnings 0 >& foo.txt
```

* Look for lines containing "syntax error" in foo.txt.
* Fix any such syntax errors and then you can commit.

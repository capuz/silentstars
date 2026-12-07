---
repo: "aa1702501963-debug/iQOO-gt"
name: "iQOO-gt"
description: "VIVO, iQOO charging control and temperature spoofing"
originalDescription: "VIVO、iQOO充电控制温度伪装"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/aa1702501963-debug/iQOO-gt"
language: "Shell"
languages: ["Shell", "JavaScript"]
languagePcts: [48, 25]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-29T15:54:47Z"
lastCommitAt: "2026-12-07T10:36:13Z"
lastReleaseAt: "2026-11-30T15:04:59Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 80
undervaluedScore: 53
maintainers: ["aa1702501963-debug"]
openGraphImageUrl: "https://opengraph.githubassets.com/80d234e46185c3b8efbec63a06fa25d45a6154872dd6221f797cd988ed669a70/aa1702501963-debug/iQOO-gt"
---

# Vivo iQOO Charging Management and Temperature Spoofing

> Author: 雪花 (Snowflake) ｜ Version: v4.4.6 (40406) ｜ A separate standalone APK version, v1.2.0, is also available

This project is completely free and open source at github.com/aa1702501963-debug/iQOO-gt. If you paid for it, you were scammed.

---

## What this does

In one sentence: **while the phone is plugged into a charger, it reduces temperature-based limits so it charges faster.**

Phones often charge slowly because a “temperature protection” feature throttles them. Once the battery reaches 38℃ or 40℃, the system automatically reduces power. This module addresses that in two ways:

1. **Make the system think the battery is cool** (temperature spoofing)
2. **Directly control the charging current** (charging power)

When it's needed, it also runs a “protection process” that reads the real temperature and automatically stops charging if the temperature exceeds the limit you set, so the phone does not actually overheat.

---

## Features

### 1. Battery temperature spoofing

When enabled, the battery temperature the system reads becomes the value you set. For example, if the real temperature is 38℃, the system sees 33℃.

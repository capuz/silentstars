---
repo: "KarlAurora/XJTU-ClasssSheduleMaster"
name: "XJTU-ClasssSheduleMaster"
description: "A tool for simulating course selection and previewing possible timetables before official XJTU course selection"
originalDescription: "在西交正式选课之前模拟选课并预览可能的课表的工具"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/KarlAurora/XJTU-ClasssSheduleMaster"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
stars: 7
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-12-26T14:07:10Z"
lastCommitAt: "2026-12-28T14:40:55Z"
lastReleaseAt: "2026-12-28T14:43:52Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 63
maintainers: ["KarlAurora", "leo-grayrat"]
openGraphImageUrl: "https://opengraph.githubassets.com/b58e402ee4642e520c0ab0cff3da0b42464bad7ae9a7163d2e1c5dc6a1a79696/KarlAurora/XJTU-ClasssSheduleMaster"
---

# XJTU-ClasssSheduleMaster (仙交排课大师)

A **pre-selection course simulation, training plan tracking, cross-enrollment planning, and timetable preview tool** for undergraduate and graduate students at **Xi'an Jiaotong University (XJTU)**, used before formal course selection.

> **Strictly read-only, defense-in-depth design**: This project listens only on the local loopback address `127.0.0.1`. It includes built-in Host/Origin/CSRF validation and an outbound allowlist for `https://*.xjtu.edu.cn`. **The underlying HTTP client hard-blocks `volunteer.do` / `deleteVolunteer.do` and all other write endpoints.** The login password is encrypted with the CAS RSA public key only during authentication, is cleared from memory immediately afterward, and is never written to disk, so it can be used safely for timetable planning before formal course selection.

---

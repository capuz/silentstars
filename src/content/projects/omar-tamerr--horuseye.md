---
repo: "Omar-tamerr/HorusEye"
name: "HorusEye"
description: "Find the fix that breaks the most routes to Domain Admin. Maps Active Directory attack paths with evidence, compares remediation options side by side, and produces an offline report for red and blue teams. Complements BloodHound."
readmeQualityOk: true
url: "https://github.com/Omar-tamerr/HorusEye"
homepage: "https://omar-tamerr.github.io/HorusEye/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["active-directory", "attack-path", "bloodhound", "blue-team", "pentest", "python", "red-team", "security-tools", "active-directory-security", "cybersecurity"]
stars: 112
forks: 13
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 5
createdAt: "2026-03-11T01:49:49Z"
lastCommitAt: "2026-12-25T10:45:28Z"
lastReleaseAt: "2026-12-25T10:24:31Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 76
undervaluedScore: 36
maintainers: ["Omar-tamerr"]
openGraphImageUrl: "https://opengraph.githubassets.com/8b9e0d0dbf01c988787d203cf4429d2c7e685ba4eed1323275d3197b57f414a6/Omar-tamerr/HorusEye"
---

# HorusEye

**Find the fewest changes that cut every user off from Domain Admin.**

Drop a SharpHound zip on a local dashboard. See who can take over the domain,
explore every route, and try the fixes before you make them.

[**Live demo**](https://omar-tamerr.github.io/HorusEye/exposure-demo.html) ·
[Website](https://omar-tamerr.github.io/HorusEye/) ·
[Documentation](#documentation) ·
[Changelog](https://github.com/Omar-tamerr/HorusEye/blob/HEAD/CHANGELOG.md)

## Why HorusEye

BloodHound shows you the attack paths. The next questions are usually harder:
which ones matter most, what should we change first, and who loses access if we
do? HorusEye reads the same export and answers those, with no database, Docker
or query language.

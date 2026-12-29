---
repo: "labrouss/S0ixStandby"
name: "S0ixStandby"
description: "Hackintosh S0ixStandby kext"
readmeQualityOk: true
url: "https://github.com/labrouss/S0ixStandby"
language: "C++"
languages: ["C++", "Swift"]
languagePcts: [59, 21]
stars: 44
forks: 21
openIssues: 19
closedIssues: 11
watchers: 0
contributors: 11
recentReleases: 10
createdAt: "2026-11-02T10:51:46Z"
lastCommitAt: "2026-12-29T18:01:25Z"
lastReleaseAt: "2026-11-21T07:00:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 77
undervaluedScore: 41
maintainers: ["labrouss"]
openGraphImageUrl: "https://opengraph.githubassets.com/a8dd2abf71cf4563a4525f7c9de7d452edbbc826f000e1c8939ea3711e131e24/labrouss/S0ixStandby"
---

# S0ixStandby

*(formerly TGLStandby, the working title)*

Real sleep for macOS on Intel laptops whose ACPI S3 is broken or missing:
macOS sleeps in **Deep Idle** (the S0 sleep built into XNU) with the Modern
Standby (S0ix) calls PC firmware expects, instead of S3. Generic: any Intel
laptop with an ACPI LPS0 device (`PNP0D80`); **not AMD**.

> **New in 0.8: the S0ixStandby app.** A menu bar app that shows how deep
> the last sleep went, what to try next, a history of your sleeps, and makes
> a redacted report for an issue. Install `S0ixStandby-<version>.pkg` from the
> [releases](https://github.com/labrouss/S0ixStandby/releases); see
> [the app](#the-app).

**Status: pre-release 0.8.** Built and released by GitHub Actions only.
**Testers with other laptops wanted**, see [Testing wanted](#testing-wanted).

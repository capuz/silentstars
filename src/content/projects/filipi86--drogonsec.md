---
repo: "filipi86/drogonsec"
name: "drogonsec"
description: "High-performance open-source security scanner combining SAST, SCA, Secret Detection, and IaC analysis, built for developers and CI/CD pipelines, using AI for recommendation!"
readmeQualityOk: true
url: "https://github.com/filipi86/drogonsec"
homepage: "https://cross-intel.com/opensource/drogonsec"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["application-security", "cicd-security", "cloud-security", "code-scanning", "dependency-scanning", "devsecops", "iac-security", "open-source-security", "sast", "sca"]
stars: 225
forks: 54
openIssues: 0
closedIssues: 8
watchers: 1
contributors: 4
recentReleases: 1
createdAt: "2026-02-25T10:31:12Z"
lastCommitAt: "2026-12-08T13:41:46Z"
lastReleaseAt: "2026-09-28T16:10:18Z"
status: "thriving"
tags: []
healthScore: 91
undervaluedScore: 31
maintainers: ["filipi86", "dependabot[bot]", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/7f861583552a7927eca7bd77a167747fcf7b3372b1350b8df62384c68686368b/filipi86/drogonsec"
---

# 🛡️ Drogonsec Security Scanner

## Featured Presentations

DrogonSec has been presented at:

- **Black Hat Europe 2026** — [Arsenal](https://blackhat.com/europe/arsenal/schedule/presenters.html#filipi-pires-46329)
- **Black Hat SecTor 2026** — [Arsenal](https://blackhat.com/sector/arsenal/schedule/presenters.html#filipi-pires-46329)
- **Black Hat MEA 2026** — [Speaker page](https://blackhatmea.com/speaker/filipi-pires-1)
- **OWASP Day Portugal** — [Talk recording](https://www.youtube.com/watch?v=TL7kwMFvWL0)

---

> An open-source, comprehensive security scanner combining SAST, SCA, and secret detection aligned with OWASP Top 10:2025 — created for intelligent remediation.

---

## What's New in v0.4.0

**Full-depth SCA.** The dependency engine now reads the tree that actually
ships — every transitive package, at the version installed — for all eight
supported ecosystems, instead of the handful a manifest declares.

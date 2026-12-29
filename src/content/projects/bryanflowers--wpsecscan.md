---
repo: "bryanflowers/wpsecscan"
name: "wpsecscan"
description: "Open-source WordPress security scanner that runs on your own machine. Authorized testing only. 294 checks; the 31 aggressive ones are opt-in, only for targets you declare you may test. A default scan also sends failed test logins and POST/PUT/DELETE probes. Install with pip or the Windows .exe from the releases. Sigstore-signed releases. AGPLv3."
readmeQualityOk: true
url: "https://github.com/bryanflowers/wpsecscan"
homepage: "https://github.com/bryanflowers/wpsecscan"
language: "Python"
languages: ["Python"]
languagePcts: [95]
topics: ["cve", "defensive-security", "owasp", "pentest", "python", "scanner", "security", "vulnerability-scanner", "wordpress", "wpscan"]
stars: 6
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-05-23T16:03:26Z"
lastCommitAt: "2026-12-29T05:31:45Z"
lastReleaseAt: "2026-05-24T11:42:15Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 69
undervaluedScore: 52
maintainers: ["bryanflowers"]
openGraphImageUrl: "https://opengraph.githubassets.com/3818c0adc963a5d1c5e38b2d2d92121555234111c3b2994ec5da835a48983f93/bryanflowers/wpsecscan"
---

# WPSecScan

> **⚠ AUTHORIZED USE ONLY**
>
> WPSecScan is a defensive security tool. Use it **only** on sites you own
> or sites whose owner has given you **written permission** to test.
> Unauthorised scanning is illegal in most jurisdictions (e.g. the US
> Computer Fraud and Abuse Act, the UK Computer Misuse Act 1990, and
> national laws under EU Directive 2013/40/EU). The maintainers accept no
> liability for misuse. By using this software you confirm you have the
> required authorisation for every target you scan.

**Open-source (AGPLv3) WordPress vulnerability scanner that runs on your own machine.**

294 checks (31 of them aggressive) plus an `authenticated` check that runs
when you supply credentials. The aggressive checks are left out unless you ask
for them and say that you own the target or may test it (see [Safety](#safety)).

This README describes the code of v2.9.1. Some checks and commands do less than
their name says: read the [known limits](https://wpsecscan.com/docs/#known-limits)
before you rely on a clean report.

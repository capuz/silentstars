---
repo: "yohang/CalendR"
name: "CalendR"
description: "A modern, object-oriented calendar management library for PHP 8.2+."
readmeQualityOk: true
url: "https://github.com/yohang/CalendR"
language: "PHP"
languages: ["PHP"]
languagePcts: [99]
stars: 466
forks: 66
openIssues: 0
closedIssues: 31
watchers: 24
contributors: 12
recentReleases: 1
createdAt: "2012-01-20T08:47:54Z"
lastCommitAt: "2026-12-26T20:39:27Z"
lastReleaseAt: "2026-12-02T21:54:02Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded"]
healthScore: 93
undervaluedScore: 23
maintainers: ["yohang"]
openGraphImageUrl: "https://opengraph.githubassets.com/633c652b1a3d94a6a3ba4798187ccafe3c9294e1514fcac3321c23f931c7d812/yohang/CalendR"
fundingLinks: ["GITHUB:https://github.com/yohang"]
---

# CalendR

**A modern, object-oriented calendar management library for PHP 8.3+.**

CalendR provides a clean, immutable, and iterable API to manipulate time periods (Years, Months, Weeks, Days...) and manage associated events.

## ✨ Features

* **Object-Oriented Periods:** Manipulate `Year`, `Month`, `Week`, `Day` as objects, not strings or timestamps.
* **Fully Iterable:** Iterate over a Year to get Months, or a Month to get Days, using native `foreach` loops.
* **Immutable by Design:** Based on `DateTimeImmutable`, ensuring safe date manipulations.
* **Event Management:** Fetch and aggregate events from multiple sources (Doctrine, API, etc.) for any period.
* **Zero Dependencies:** The core library has no external dependencies.
* **Framework Integrations:** Includes a Symfony Bundle and Twig extensions.

## 📦 Installation

```bash
composer require yohang/calendr
```

## 🚀 Usage

### 1. Navigating Time

The Calendar class is your main entry point. It acts as a factory to create periods configured with your preferences (e.g., first day of the week).

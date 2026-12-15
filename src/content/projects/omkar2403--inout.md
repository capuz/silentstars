---
repo: "omkar2403/inout"
name: "inout"
description: "IN OUT MANAGEMENT SYSTEM"
readmeQualityOk: true
url: "https://github.com/omkar2403/inout"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [90]
stars: 12
forks: 13
openIssues: 0
closedIssues: 13
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2018-02-04T19:17:12Z"
lastCommitAt: "2026-12-15T10:02:26Z"
lastReleaseAt: "2025-03-18T06:41:26Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 90
undervaluedScore: 52
maintainers: ["omkar2403"]
openGraphImageUrl: "https://opengraph.githubassets.com/18be747aae60c4995a5b0d16d680eff7703d535fc5f2daf6fe499f4b201aaf77/omkar2403/inout"
---

# In Out Management System

**A fast, Koha-integrated gate register and patron analytics system for libraries, reading rooms, and study zones.**

---

## ⚡ Quick Start (One-Command Install)

For **Ubuntu / Debian** servers already running **Koha**, paste this single command into your terminal:

```bash
curl -fsSL https://raw.githubusercontent.com/omkar2403/inout/master/install.sh | sudo bash
```

> **Tip**
>
> After installation finishes, open `http://<server-ip>/inout/login.php` in your browser and you're ready to scan barcodes! Need manual steps or installer flags? See **[install.md](https://github.com/omkar2403/inout/blob/HEAD/install.md)**.

### 🛡️ How Koha Is Protected

> **Important**
>
> This application uses **read-only direct MySQL access** (because Koha's REST API does not cover all required gate-register workflows) and is designed so it **cannot harm Koha or its database**:

---
repo: "CloudSecurityOfficeHours/csoh.org"
name: "csoh.org"
description: "Cloud Security Office Hours"
readmeQualityOk: true
url: "https://github.com/CloudSecurityOfficeHours/csoh.org"
language: "HTML"
languages: ["HTML"]
languagePcts: [91]
stars: 21
forks: 12
openIssues: 0
closedIssues: 90
watchers: 0
contributors: 16
recentReleases: 0
createdAt: "2026-02-14T17:57:56Z"
lastCommitAt: "2026-12-26T09:31:05Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 100
undervaluedScore: 64
maintainers: ["github-actions[bot]", "Nunley", "csoh-github-ci[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d5f7f9f28cce8c4abbb11abac80406a109d065ad81bbef7fdfc494c448727050/CloudSecurityOfficeHours/csoh.org"
discussionCount: 0
---

# Cloud Security Office Hours

This repository is the source of [csoh.org](https://csoh.org), the website of a free cloud security community. It is also a worked example: a real site whose build, deployment and security are done in the open, in files that are commented so they can be read as lessons.

🌐 **[csoh.org](https://csoh.org)** · 📅 **[Friday Zoom, 7am Pacific](https://csoh.kit.com/39feb4f397)** · 📡 **[RSS](https://csoh.org/feed.xml)**

- **Plain files.** Every page is an `.html` file you can open and read. There is no build step and no framework.
- **Scripts keep the pages consistent.** Python scripts in `tools/` write the parts that repeat on every page (the menu, the counts, the search index) and check the things that must not break.
- **Automation runs the scripts.** GitHub Actions workflows run them on every pull request and on a schedule.
- **Three clouds behind one front door.** A change merged to `main` is published to AWS, Azure and Google Cloud at the same time. Cloudflare sits in front of all three and sends each visitor to one of them.
- **Written to be read.** The workflows and the infrastructure code explain themselves line by line.

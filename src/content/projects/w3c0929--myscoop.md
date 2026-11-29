---
repo: "w3c0929/myscoop"
name: "myscoop"
description: "Collection of productivity tools, resource curation, and PC tips"
originalDescription: "效率工具大全，资源整理，电脑小技巧"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/w3c0929/myscoop"
language: "PowerShell"
languages: ["PowerShell", "Python"]
languagePcts: [53, 45]
stars: 33
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-28T14:10:06Z"
lastCommitAt: "2026-11-29T12:21:02Z"
lastReleaseAt: "2026-06-29T22:44:19Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 34
maintainers: ["w3c0929"]
openGraphImageUrl: "https://opengraph.githubassets.com/273cb720277d5f8ad7d5855fac8a4a7db189d1d6285c744b5520bd78daa8b43c/w3c0929/myscoop"
---

# myscoop

Personal Scoop Bucket repository that collects Windows software from GitHub, with support for one-click install and automatic updates.

## Quick install (recommended)

If you don't want to run the commands below one by one, use the one-click restore script:

> **Before running the script for the first time (required):** Open PowerShell and run `Set-ExecutionPolicy RemoteSigned -Scope CurrentUser` once. This allows local scripts; remote scripts still need to be signed.

**Universal method (works on Windows 10 / 11 / 7, no need to download the script manually). For Win7, install WMF 5.1 first**

Run one of the following commands in PowerShell. The commands already include the execution policy setting, and they automatically download the script to a temporary directory and run it. If setting the policy fails because of Group Policy restrictions, run the step above manually first.

- **With mirror acceleration (recommended for networks in China):**

---
repo: "w3c0929/myscoop"
name: "myscoop"
description: "Comprehensive collection of productivity tools, curated resources, and computer tips"
originalDescription: "效率工具大全，资源整理，电脑小技巧"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/w3c0929/myscoop"
language: "PowerShell"
languages: ["PowerShell", "Python"]
languagePcts: [54, 44]
stars: 76
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-28T14:10:06Z"
lastCommitAt: "2026-12-22T20:21:42Z"
lastReleaseAt: "2026-06-29T22:44:19Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 29
maintainers: ["w3c0929"]
openGraphImageUrl: "https://opengraph.githubassets.com/10ea8e74113e3a716b2c6081170f90a71c1c39be8d59c5bbe08fa0fe6c04158d/w3c0929/myscoop"
---

# myscoop

Personal Scoop Bucket repository that collects Windows software from GitHub, with support for one-click installation and automatic updates.

## 1. Quick Install (Recommended)

If you don't want to run the commands below one by one, use the one-click restore script:

> **Before running the script for the first time (required):** Open PowerShell and run `Set-ExecutionPolicy RemoteSigned -Scope CurrentUser` once. This allows local scripts; remote scripts still need to be signed.

### 1.1 General method (for Windows 10 / 11 / 7, no manual script download needed). For Win7, install WMF 5.1 first

In PowerShell, run one of the following commands. The command already includes the execution policy setting and automatically downloads the script to a temporary directory before running it. If the setting fails because of Group Policy restrictions, first run the policy command manually as described above.

- **With mirror acceleration (recommended for networks in mainland China)**:

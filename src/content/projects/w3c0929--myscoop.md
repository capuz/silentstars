---
repo: "w3c0929/myscoop"
name: "myscoop"
description: "Comprehensive collection of productivity tools, resource curation, and computer tips"
originalDescription: "效率工具大全，资源整理，电脑小技巧"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/w3c0929/myscoop"
language: "PowerShell"
languages: ["PowerShell", "Python"]
languagePcts: [54, 43]
stars: 48
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-28T14:10:06Z"
lastCommitAt: "2026-12-06T12:21:17Z"
lastReleaseAt: "2026-06-29T22:44:19Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 32
maintainers: ["w3c0929"]
openGraphImageUrl: "https://opengraph.githubassets.com/4a1086716b8bbed978b89fbd12d939949f6e36ff59098e4fcd17a9b3803e803a/w3c0929/myscoop"
---

# myscoop

Personal Scoop Bucket repository that collects Windows software from GitHub, with support for one-click installation and automatic updates.

## 1. Quick Installation (Recommended)

If you don't want to run the commands below one by one, use the one-click restore script:

> **Before running the script for the first time (required):** Open PowerShell and run `Set-ExecutionPolicy RemoteSigned -Scope CurrentUser` once. This allows local scripts; remote scripts still need to be signed.

### 1.1 General method (works on Windows 10 / 11 / 7; no need to manually download the script). For Windows 7, install WMF 5.1 first

In PowerShell, run one of the following commands. The command already includes the execution policy setting and automatically downloads the script to a temporary directory before running it. If setting the policy fails due to Group Policy restrictions, first run the manual step described above once.

- **With mirror acceleration (recommended for networks in mainland China)**:

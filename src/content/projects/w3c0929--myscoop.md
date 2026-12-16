---
repo: "w3c0929/myscoop"
name: "myscoop"
description: "Efficiency tools collection, resource curation, computer tips"
originalDescription: "效率工具大全，资源整理，电脑小技巧"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/w3c0929/myscoop"
language: "PowerShell"
languages: ["PowerShell", "Python"]
languagePcts: [54, 44]
stars: 65
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-28T14:10:06Z"
lastCommitAt: "2026-12-16T16:21:39Z"
lastReleaseAt: "2026-06-29T22:44:19Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 30
maintainers: ["w3c0929"]
openGraphImageUrl: "https://opengraph.githubassets.com/900f69fc62d56f952dfed20e74c1e333997b8e91d05afe42c6d5082475c2b5ae/w3c0929/myscoop"
---

# myscoop

Personal Scoop Bucket repository, collecting Windows software from GitHub, supporting one-click installation and automatic updates.

## 1. Quick Installation (Recommended)

If you don't want to run the commands below one by one, use the one-click restore script:

> **Before running the script for the first time (required)**: Open PowerShell and run `Set-ExecutionPolicy RemoteSigned -Scope CurrentUser` once (allows local scripts; remote scripts still need to be signed).

### 1.1 General Method (works on Windows 10 / 11 / 7, no manual script download needed). For Win7, install WMF 5.1 first

In PowerShell, run one of the following commands (the command already includes the execution policy setting and will automatically download the script to the temp directory before running it; if setting it fails due to Group Policy restrictions, first run the step above manually):

- **With mirror acceleration (recommended for networks in China)**:

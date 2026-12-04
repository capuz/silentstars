---
repo: "w3c0929/myscoop"
name: "myscoop"
description: "A comprehensive collection of efficiency tools, resource compilations, and PC tips"
originalDescription: "效率工具大全，资源整理，电脑小技巧"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/w3c0929/myscoop"
language: "PowerShell"
languages: ["PowerShell", "Python"]
languagePcts: [54, 43]
stars: 46
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-28T14:10:06Z"
lastCommitAt: "2026-12-04T20:29:28Z"
lastReleaseAt: "2026-06-29T22:44:19Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 32
maintainers: ["w3c0929"]
openGraphImageUrl: "https://opengraph.githubassets.com/360a7602ae2a978e49a45e5c156caa0b4b662cac7c3aacd02bbd4b99ed126c0f/w3c0929/myscoop"
---

# myscoop

Personal Scoop Bucket repository, collecting Windows software from GitHub, supporting one-click installation and automatic updates.

## 1. Quick Install (Recommended)

If you don't want to run the commands below one by one, use the one-click restore script:

> **Before running the script for the first time (required)**: Open PowerShell and run `Set-ExecutionPolicy RemoteSigned -Scope CurrentUser` once (allows local scripts; remote scripts still need to be signed).

### 1.1 General Method (Windows 10 / 11 / 7 compatible, no need to manually download the script). For Win7, install WMF 5.1 first

In PowerShell, run one of the following commands (the command already includes the execution policy setting and will automatically download the script to a temporary directory and run it; if setting it fails due to Group Policy restrictions, first run the manual step described above once):

- **With mirror acceleration (recommended for networks in China)**:

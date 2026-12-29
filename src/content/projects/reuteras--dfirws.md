---
repo: "reuteras/dfirws"
name: "dfirws"
description: "Do DFIR work in a Windows Sandbox"
readmeQualityOk: true
url: "https://github.com/reuteras/dfirws"
homepage: "https://reuteras.github.io/dfirws/"
language: "PowerShell"
languages: ["PowerShell"]
languagePcts: [92]
topics: ["malware-analysis", "powershell", "windows-sandbox"]
stars: 24
forks: 3
openIssues: 1
closedIssues: 203
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2023-02-24T12:43:30Z"
lastCommitAt: "2026-12-29T11:29:05Z"
lastReleaseAt: "2025-06-09T10:18:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 66
maintainers: ["reuteras", "dependabot[bot]", "claude"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/606028207/1ae13f3d-fde8-47ad-9c4c-08bacfe428e5"
discussionCount: 0
---

# dfirws: DFIR in Windows Sandbox

DFIRWS is a solution to do digital forensics and incident response work in a Windows Sandbox. There are many great tools available for DFIR work but it can be time consuming to set up a good environment and keep it updated.

The first part of DFIRWS handles downloads and updates of the included tools. This is handled by the script **downloadFiles.ps1**. The second part is the scripts that starts and configures a Windows Sandbox. Third part of DFIRWS is a collection of scripts to sync the tools to an offline environment.

**Recommendation:** Exclude the folder where you have the dfirws code from your antivirus program. I don't want to have to recommend this but the reason is that AV tools classify some legitimate tools as malware. The choice is yours.

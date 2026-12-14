---
repo: "no-faff/InstallerClean"
name: "InstallerClean"
description: "Open source tool to safely clean orphaned Windows Installer files and reclaim disk space"
readmeQualityOk: true
url: "https://github.com/no-faff/InstallerClean"
language: "C#"
languages: ["C#"]
languagePcts: [77]
topics: ["disk-cleanup", "msi", "patchcleaner", "windows", "disk-space", "open-source", "windows-installer", "cleanup-tool", "cli", "csharp"]
stars: 461
forks: 19
openIssues: 2
closedIssues: 8
watchers: 4
contributors: 5
recentReleases: 0
createdAt: "2026-02-19T04:21:33Z"
lastCommitAt: "2026-12-14T09:51:37Z"
lastReleaseAt: "2026-04-18T05:43:54Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 95
undervaluedScore: 29
maintainers: ["FarmLox", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d139a62956d43aaa10455a89b6fb8f9e6738cf57afadeb7826e01c25024ffb99/no-faff/InstallerClean"
fundingLinks: ["KO_FI:https://ko-fi.com/nofaff"]
discussionCount: 4
---

- **What:** InstallerClean does one thing: it removes unneeded files from `C:\Windows\Installer`, a hidden folder that fills up as you install and update software. After a quick scan it tells you whether you have any, shows more detail for the curious, and lets you move them somewhere else or delete them to free up space on your C: drive.
- **You might be here because:** You used [WinDirStat](https://github.com/windirstat/windirstat), WizTree or TreeSize, saw `C:\Windows\Installer` taking up a lot of space and didn't know what was in there. InstallerClean knows what's in those files with random-looking names like `9f05cba.msi` and tells you which ones you can safely remove.
- **How much space:** The chart above shows the results of the optional reports sent in via the app (thanks, everyone). Of the 64% that freed space, the median reclaimed is 1.5 GB. That's files you probably didn't know existed just sitting there taking up space. 20.6% of *all* machines reclaimed 5 GB or more, and some freed hundreds of GB. The more MSI-based software you install, the more unneeded files you'll have.
  
  
- **Is it safe:** Yes. All it touches is files in `C:\Windows\Installer`.

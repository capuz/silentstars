---
repo: "Stratus-Security/Sift"
name: "Sift"
description: "Fast, cross-platform CLI for finding secrets and sensitive data across filesystems, SMB, Active Directory, Microsoft 365, Slack, Jira and Confluence."
readmeQualityOk: true
url: "https://github.com/Stratus-Security/Sift"
homepage: "https://www.stratussecurity.com"
language: "C#"
languages: ["C#"]
languagePcts: [99]
topics: ["active-directory", "cli", "confluence", "cross-platform", "data-discovery", "filesystem", "jira", "microsoft-365", "penetration-testing", "pentesting"]
stars: 35
forks: 1
openIssues: 1
closedIssues: 3
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-08-21T06:05:02Z"
lastCommitAt: "2026-12-07T12:29:33Z"
lastReleaseAt: "2026-08-25T07:32:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 31
maintainers: ["coj337"]
openGraphImageUrl: "https://opengraph.githubassets.com/5e8b63ba56720fe9a572e8faece0ab20d276cf125dc4c323b304073af6578f38/Stratus-Security/Sift"
---

# Stratus Sift

## What's this?
Sift is a tool developed by Stratus Security to improve our penetration testing, open-sourced to help improve data security for pentesters and security teams.
It searches data you can access for secrets and sensitive information across a number of platforms and it's *very* effective.

It's the [fastest and most effective](#benchmarks) tool for scanning shares, computers and cloud services (Including SharePoint, Teams, Slack, Jira and Confluence). See [here](#why-make-this-is-this-snaffler) for a big ol' list of why it's the best. e.g. Enable local LLMs to sift through false positives!

## TL;DR: How do I run this?
The quickest way, if you're familiar with Snaffler, is:
```
.\sift.exe local --path C:\
```

For credentials, source selection, and more examples, use the [scan guides](#run-a-scan).

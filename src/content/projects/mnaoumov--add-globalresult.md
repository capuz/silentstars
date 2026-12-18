---
repo: "mnaoumov/Add-GlobalResult"
name: "Add-GlobalResult"
description: "A helper which adds PowerShell's auto variable $Global:LastResult"
readmeQualityOk: true
url: "https://github.com/mnaoumov/Add-GlobalResult"
language: "PowerShell"
languages: ["PowerShell"]
languagePcts: [100]
stars: 6
forks: 0
openIssues: 0
closedIssues: 3
watchers: 2
contributors: 1
recentReleases: 1
createdAt: "2015-01-10T13:40:49Z"
lastCommitAt: "2026-12-18T05:44:55Z"
lastReleaseAt: "2026-12-07T21:27:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "funded"]
healthScore: 93
undervaluedScore: 58
maintainers: ["mnaoumov"]
openGraphImageUrl: "https://opengraph.githubassets.com/78a65dda9a70e49d0ba7b94f4236c155573357c9d6ffcbe99709fa3efc195514/mnaoumov/Add-GlobalResult"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/mnaoumov"]
discussionCount: 0
---

# Add-GlobalResult

A PowerShell module, `LastResult`, that keeps the output of your last commands, so that you can use it again without running the command a second time.

```powershell
PS> Get-ChildItem -Path C:\Windows -Filter *.log
PS> $0 | Remove-Item -WhatIf      # $0 is the newest result
PS> $LastResult.Count            # $LastResult is the same object under its full name
```

It captures every kind of output: a single object, an array, `$null`, and the objects behind `Format-Table`, `Format-List` and the other `Format-*` cmdlets. The output still appears at once, as it streams.

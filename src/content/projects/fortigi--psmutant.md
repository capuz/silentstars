---
repo: "Fortigi/PSMutant"
name: "PSMutant"
description: "Mutation testing for PowerShell — AST-based, sandboxed, Pester-native. The metric line coverage can't give you."
readmeQualityOk: true
url: "https://github.com/Fortigi/PSMutant"
language: "PowerShell"
languages: ["PowerShell"]
languagePcts: [100]
stars: 6
forks: 2
openIssues: 6
closedIssues: 150
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-07-03T13:12:25Z"
lastCommitAt: "2026-12-28T12:14:47Z"
lastReleaseAt: "2026-10-18T19:07:15Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 66
maintainers: ["TaekeK", "claude", "alexey-petrov-ext"]
openGraphImageUrl: "https://opengraph.githubassets.com/10057e0653d88c9a5e1dd388ee25ed82d43dfdab9ed152e347d10fd535ca267a/Fortigi/PSMutant"
---

# PSMutant

**Mutation testing for PowerShell.** The metric that proves a test would *catch a bug*,
not merely *run the line*.

Line/branch coverage only tells you a line executed. PSMutant injects small faults
("mutants") into your scripts — flip `-eq` to `-ne`, `$true` to `$false`, `5` to `6`,
drop a `-not` — and checks whether your Pester suite **fails**. The percentage it catches
is your **mutation score**: the share of injected bugs your tests would actually stop.

It's built on PowerShell's own AST (no Python, no external parser — StrykerJS is JS-only),
and every mutant runs inside a **throwaway sandbox**, so your source is never modified,
even if a run is interrupted.

> To our knowledge, PSMutant is the first mutation-testing module on the PowerShell Gallery.

## Install

```powershell
Install-Module PSMutant -Scope CurrentUser
```

Requires PowerShell 7.0+ and Pester 5.2+. Both floors are executed by a CI gate rather than
declared -- one leg per supported minor of each. On PowerShell 7.0 to 7.3 use Pester 5.x:
Pester 6 fails there with `Unable to find type [PesterConfiguration]`, which is Pester's
constraint rather than this module's.

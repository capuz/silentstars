---
repo: "Galvnyz/M365-Assess"
name: "M365-Assess"
description: "Read-only security checks for Microsoft 365. Run M365 Assess in PowerShell to generate an offline HTML report with evidence, compliance mappings and prioritized fixes."
readmeQualityOk: true
url: "https://github.com/Galvnyz/M365-Assess"
homepage: "https://galvnyz.com/tools/m365-assess"
language: "PowerShell"
languages: ["PowerShell"]
languagePcts: [83]
topics: ["compliance", "intune", "m365", "microsoft365", "cis-benchmarks", "cloud-security", "conditional-access", "entra-id", "exchange-online", "microsoft-365"]
stars: 218
forks: 47
openIssues: 29
closedIssues: 566
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2026-03-07T20:39:57Z"
lastCommitAt: "2026-12-17T10:18:30Z"
lastReleaseAt: "2026-03-15T19:18:56Z"
status: "thriving"
tags: ["funded"]
healthScore: 91
undervaluedScore: 37
maintainers: ["Daren9m", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1175526040/9ff0176b-723f-4744-8c77-4176ce9111e2"
fundingLinks: ["GITHUB:https://github.com/Galvnyz"]
discussionCount: 0
---

**[Get started](#get-started)** &nbsp; · &nbsp; **[Sample report](https://github.com/Galvnyz/M365-Assess/blob/HEAD/docs/sample-report/_Example-Report.html)** &nbsp; · &nbsp; **[Documentation](https://github.com/Galvnyz/M365-Assess/blob/HEAD/docs/INDEX.md)** &nbsp; · &nbsp; **[Changelog](https://github.com/Galvnyz/M365-Assess/blob/HEAD/CHANGELOG.md)**

**M365 Assess** checks your Microsoft 365 tenant from PowerShell without changing its settings. Open the offline report to see what needs attention first, inspect the evidence behind a finding, and decide which fixes to tackle next.

**319 security checks** · **20 compliance frameworks** · [Explore coverage](https://github.com/Galvnyz/M365-Assess/blob/HEAD/docs/reference/COVERAGE.md)

## Get started

Run these commands in **PowerShell 7.6 or later**. The wizard lets you choose a tenant, sections, sign-in method and output folder.

```powershell
Install-Module M365-Assess -Scope CurrentUser
Invoke-M365Assessment
```

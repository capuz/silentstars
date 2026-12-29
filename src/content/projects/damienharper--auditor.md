---
repo: "DamienHarper/auditor"
name: "auditor"
description: "auditor, the missing audit log library"
readmeQualityOk: true
url: "https://github.com/DamienHarper/auditor"
language: "PHP"
languages: ["PHP"]
languagePcts: [98]
topics: ["audit-logs", "auditor", "auditing-services", "diffs", "audit-bundle", "doctrine", "audit-log", "audit-trail", "audits", "doctrine2"]
stars: 202
forks: 62
openIssues: 1
closedIssues: 106
watchers: 2
contributors: 26
recentReleases: 0
createdAt: "2020-05-08T20:59:42Z"
lastCommitAt: "2026-12-29T00:14:51Z"
lastReleaseAt: "2022-03-08T08:30:00Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 98
undervaluedScore: 43
maintainers: ["DamienHarper", "dependabot[bot]", "oleg-andreyev"]
openGraphImageUrl: "https://opengraph.githubassets.com/1c3e78b3c1e8db23e0a4874851248372a3bc024caa7902da28ba57a488892782/DamienHarper/auditor"
---

# auditor [](https://twitter.com/intent/tweet?text=auditor,%20the%20missing%20audit%20log%20library.&url=https://github.com/DamienHarper/auditor&hashtags=auditor)

The purpose of `auditor` is to provide an easy and standardized way to collect audit logs:
who changed what, when, and how. It is the core of the auditor family: it defines the contracts
and the audit entry model, and providers do the change tracking and the storage.

## Which package do I need?
| Your application                     | Install                                                     | Brings                                              |
|:-------------------------------------|:------------------------------------------------------------|:----------------------------------------------------|
| Symfony with Doctrine ORM            | `composer require damienharper/auditor-bundle`              | auditor + Doctrine provider + configuration + viewer |
| Doctrine ORM without Symfony         | `composer require damienharper/auditor-doctrine-provider`   | auditor + Doctrine provider                         |

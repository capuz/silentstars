---
repo: "demosthenesk/LinBASIC-Studio"
name: "LinBASIC-Studio"
description: "A Visual Basic 6 compatible development environment for Linux and Windows"
readmeQualityOk: true
url: "https://github.com/demosthenesk/LinBASIC-Studio"
homepage: "https://discord.gg/sRHCxRzHAZ"
language: "C"
languages: ["C", "C++"]
languagePcts: [40, 31]
stars: 8
forks: 2
openIssues: 2
closedIssues: 12
watchers: 2
contributors: 2
recentReleases: 10
createdAt: "2026-11-17T14:57:13Z"
lastCommitAt: "2026-12-19T16:45:16Z"
lastReleaseAt: "2026-12-05T20:44:07Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 63
maintainers: ["demosthenesk", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/881f5484b3711ba36344ebad9c94a8774e229a2809b63695242ac9c39f55f37e/demosthenesk/LinBASIC-Studio"
---

# LinBASIC Studio

**A Visual Basic 6 compatible development environment for Linux and Windows.**

> **Since 2.1.6**: **MTS / COM+: real transactions, roles and object pooling** in the programs of LinBASIC Studio
> (Linux and Windows). The ADO connections and DAO databases that an object of a transaction opens - Jet files,
> SQLite files, the installable ISAMs, ODBC data sources - are enlisted in it, as SQL Server's under MSDTC, and the
> end of the transaction commits them all in two phases or rolls them all back: an aborted transaction leaves no
> change in any of them (a coordinator's log and the prepared copy of each Jet file finish a commit a program left
> between its phases). `BeginTrans` of an enlisted connection gives `XACT_E_XTIONEXISTS`, an object activated in a
> doomed transaction `CONTEXT_E_ABORTING`, `ContextInfo.GetTransaction` an object.

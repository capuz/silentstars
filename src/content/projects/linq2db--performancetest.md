---
repo: "linq2db/PerformanceTest"
name: "PerformanceTest"
description: "Linq To DB performance testing tool"
readmeQualityOk: true
url: "https://github.com/linq2db/PerformanceTest"
language: "C#"
languages: ["C#"]
languagePcts: [97]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 6
contributors: 5
recentReleases: 0
createdAt: "2018-05-18T17:37:12Z"
lastCommitAt: "2026-12-22T12:46:45Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 85
undervaluedScore: 62
maintainers: ["igor-tkachev"]
openGraphImageUrl: "https://opengraph.githubassets.com/df06aabcd04d1e44a1103aee2a083b0f5d15c32cefed3797f3a0fcbf92887367/linq2db/PerformanceTest"
---

# linq2db PerformanceTest

Compares linq2db with plain ADO.NET and other data access libraries on SQL Server, and tracks
linq2db's own performance over time. linq2db comes from NuGet (6.6.0 by default); any other
release, a nightly package or a linq2db source checkout can be chosen at build time (see "linq2db version").

Libraries: ADO.NET (baseline, in two variants: "AdoNet" and "AdoNet Param"), linq2db (Sql, Linq, Linq Inline, Compiled, Compiled Inline), EF Core
(Sql, Linq, Compiled), Dapper, PetaPoco; on .NET Framework 4.8 also EF6, LINQ to SQL and BLToolkit.
Target frameworks: `net10.0` and `net481`.

## Running

```
dotnet build ConsoleRunner/ConsoleRunner.csproj -c Release
dotnet ConsoleRunner/bin/6.6.0/Release/net10.0/ConsoleRunner.dll [--connection "<connection string>"] [--group "<group name>"] [perform]
```

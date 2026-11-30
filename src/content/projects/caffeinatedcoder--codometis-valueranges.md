---
repo: "CaffeinatedCoder/CodoMetis.ValueRanges"
name: "CodoMetis.ValueRanges"
description: "PostgreSQL's range, multirange and array types as first-class .NET values: ranges and value sets with their full algebra in memory, and the same code as SQL via EF Core. BCL and NodaTime."
readmeQualityOk: true
url: "https://github.com/CaffeinatedCoder/CodoMetis.ValueRanges"
homepage: "https://caffeinatedcoder.github.io/CodoMetis.ValueRanges/"
language: "C#"
languages: ["C#"]
languagePcts: [99]
topics: ["discriminated-unions", "dotnet-library", "interval-algebra", "interval-arithmetic", "intervals", "multirange", "range", "set-operations", "range-types", "postgresql"]
stars: 6
forks: 0
openIssues: 55
closedIssues: 257
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-10T17:24:51Z"
lastCommitAt: "2026-11-30T12:37:42Z"
lastReleaseAt: "2026-08-15T22:12:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 94
undervaluedScore: 55
maintainers: ["CaffeinatedCoder"]
openGraphImageUrl: "https://opengraph.githubassets.com/fc9bd3e30685fe7e78fd2a540deadbaee71056f9f27e16817b030da217c97439/CaffeinatedCoder/CodoMetis.ValueRanges"
discussionCount: 1
---

# CodoMetis.ValueRanges

Immutable **range types** (`[2025-06-01, 2025-06-08]`) and **value sets** (`{alpha, beta}`) for
.NET. You get the complete interval and membership algebra in your own process, with no ORM and no
database driver. An EF Core package runs the same calls as SQL against native PostgreSQL range,
multirange and array columns, so one expression means the same thing in a unit test and in SQL.

## Install

```sh
dotnet add package CodoMetis.ValueRanges
```

Version 11 needs .NET 11, and version 10 needs .NET 10. Until 11.0.0 is released, `dotnet add package`
installs 10.x, and the 11 previews need `--prerelease`. To run your LINQ queries as SQL, add the EF Core package,
[`CodoMetis.ValueRanges.EFCore.PostgreSQL`](https://github.com/CaffeinatedCoder/CodoMetis.ValueRanges/blob/HEAD/docs/efcore.md). It needs PostgreSQL 16 or later. For NodaTime types, add the
[NodaTime packages](#nodatime). To reject overlapping rows with an exclusion constraint on the 11 line, add
[`CodoMetis.ValueRanges.EFCore.PostgreSQL.SchemaKit`](https://github.com/CaffeinatedCoder/CodoMetis.ValueRanges/blob/HEAD/docs/efcore.md#reject-overlapping-rows-with-an-exclusion-constraint).

Good to know:

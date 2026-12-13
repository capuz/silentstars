---
repo: "OrodruinLabs/DeltaMapper"
name: "DeltaMapper"
description: "Fast, diff-aware .NET object mapper. MIT licensed."
readmeQualityOk: true
url: "https://github.com/OrodruinLabs/DeltaMapper"
language: "C#"
languages: ["C#"]
languagePcts: [99]
topics: ["automapper-alternative", "csharp", "dotnet", "mapping", "object-mapper", "source-generator"]
stars: 7
forks: 1
openIssues: 2
closedIssues: 20
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-16T22:39:15Z"
lastCommitAt: "2026-12-13T18:15:26Z"
lastReleaseAt: "2026-03-23T18:23:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 56
maintainers: ["morpheums"]
openGraphImageUrl: "https://opengraph.githubassets.com/db2da118170315caa9be3d72800510aeb007f95b9af7247fc981b41fe7b7fe52/OrodruinLabs/DeltaMapper"
discussionCount: 1
---

---

## Benchmarks at a Glance

| Scenario | DeltaMapper (source-generated) | Mapperly | AutoMapper | Hand-written |
|----------|-------------------------------:|---------:|-----------:|-------------:|
| **Flat object** (5 props) | 9 ns direct · 24 ns via `IMapper` / 48 B | 8 ns / 48 B | 54 ns / 48 B | 7 ns / 48 B |
| **Nested object** (2 levels) | 42 ns / 120 B | 40 ns / 120 B | 75 ns / 120 B | 34 ns / 120 B |
| **Collection** (10 items) | 143 ns / 592 B | 113 ns / 520 B | 237 ns / 712 B | 136 ns / 592 B |

> `[GenerateMap]` maps; nested and collection rows go through `IMapper`. Apple M1 Max, .NET 10. Full results, including the runtime `Profile` path, are in [BENCHMARKS.md](https://github.com/OrodruinLabs/DeltaMapper/blob/HEAD/BENCHMARKS.md).

---

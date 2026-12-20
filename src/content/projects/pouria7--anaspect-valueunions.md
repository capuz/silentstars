---
repo: "Pouria7/AnAspect.ValueUnions"
name: "AnAspect.ValueUnions"
description: "Allocation-free custom union types for C# 15 / .NET 11 (and Classic C# 9 / Unity)"
readmeQualityOk: true
url: "https://github.com/Pouria7/AnAspect.ValueUnions"
language: "C#"
languages: ["C#"]
languagePcts: [100]
topics: ["csharp", "discriminated-union", "dotnet", "source-generator", "unity3d"]
stars: 5
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-16T11:42:20Z"
lastCommitAt: "2026-12-20T09:40:08Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 23
maintainers: ["Pouria7"]
openGraphImageUrl: "https://opengraph.githubassets.com/fe96ed653888c132ecc6d708801a7b97065552a47537a733d48689cee484413d/Pouria7/AnAspect.ValueUnions"
---

# AnAspect.ValueUnions

**Zero-allocation, zero-dependency discriminated union structs for C# 15 / .NET 11 and Classic C# 9 / `netstandard2.1` / Unity.**

> **Experimental (`v0.2.0`):** Supports primitives, enums, well-known `<=16B` structs (`DateTime`, `Guid`, `decimal`, `Vector3`, Unity types) without `LayoutKind.Explicit`, and arbitrary unmanaged structs via nested explicit `Payload`.  
> **Related project:** Looking for zero-discriminator, single-`object` reference unions via IL weaving on pre-C# 15 runtimes? See **[AnAspect.OneOf](https://github.com/Pouria7/AnAspect.OneOf)**.

---

## Quick Start

Install the source generator from [NuGet](https://www.nuget.org/packages/AnAspect.ValueUnions) (zero runtime dependency — `ValueUnionAttribute` is emitted internally into your assembly):

```powershell
dotnet add package AnAspect.ValueUnions
```

Declare a top-level, non-generic `readonly partial struct` with `[ValueUnion(...)]`:

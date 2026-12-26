---
repo: "JayArrowz/IspcSharp"
name: "IspcSharp"
description: "SPMD-on-SIMD programming for C#. Write scalar-looking kernels, run them across all SIMD lanes and all cores. Inspired by Intel ISPC"
readmeQualityOk: true
url: "https://github.com/JayArrowz/IspcSharp"
language: "C#"
languages: ["C#"]
languagePcts: [100]
topics: ["avx", "ispc", "parallel", "performance", "simd", "spmd", "vectorization", "csharp"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-07-13T16:45:41Z"
lastCommitAt: "2026-12-26T20:38:16Z"
lastReleaseAt: "2026-08-15T16:33:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 81
undervaluedScore: 47
maintainers: ["JayArrowz", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/73f4709975567df44152bef14dd79f216ffd321077aa5c5ce0e9f4d9e0ea39b4/JayArrowz/IspcSharp"
---

# IspcSharp

IspcSharp generates SIMD code from C# loops. Write a kernel for one element, then choose the original scalar method, single-threaded SIMD or parallel SIMD. The managed runtime uses `System.Numerics.Vector<T>` and hardware intrinsics on x64 and Arm64.

**[Documentation](https://github.com/JayArrowz/IspcSharp/wiki)** · **[38 runnable examples](https://raw.githubusercontent.com/wiki/JayArrowz/IspcSharp/assets/Cookbook.zip)** · **[Coming from ISPC?](https://github.com/JayArrowz/IspcSharp/wiki/ISPC-concept-map)**

## Quickstart

Add both packages to your `.csproj` inside `<Project>`. The [installation guide](https://github.com/JayArrowz/IspcSharp/wiki/Getting-started) uses the .NET 11 SDK and targets .NET 10.

```xml
<ItemGroup>
  <PackageReference Include="IspcSharp" Version="1.3.1" />
  <PackageReference Include="IspcSharp.Generators" Version="1.3.1"
                    OutputItemType="Analyzer" ReferenceOutputAssembly="false" PrivateAssets="all" />
</ItemGroup>
```

Replace `Program.cs` in a console project with this example and run `dotnet run -c Release`.

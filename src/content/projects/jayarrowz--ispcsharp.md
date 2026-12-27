---
repo: "JayArrowz/IspcSharp"
name: "IspcSharp"
description: "SPMD programming for C#. Write scalar-looking kernels and run them across SIMD lanes, CPU cores, and GPUs via Vulkan and SPIR-V. Inspired by Intel ISPC."
readmeQualityOk: true
url: "https://github.com/JayArrowz/IspcSharp"
language: "C#"
languages: ["C#"]
languagePcts: [100]
topics: ["avx", "ispc", "parallel", "performance", "simd", "spmd", "vectorization", "csharp", "gpu", "spirv"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-07-13T16:45:41Z"
lastCommitAt: "2026-12-27T18:23:06Z"
lastReleaseAt: "2026-08-15T16:33:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 82
undervaluedScore: 47
maintainers: ["JayArrowz", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/fbb32aacf175597bb3ff252aee8c04827e8b88c93c75d3c8aa72491f908762d7/JayArrowz/IspcSharp"
---

# IspcSharp

Write a C# loop once and run it as scalar C#, SIMD, parallel SIMD or Vulkan GPU compute. IspcSharp generates CPU code for x64 and Arm64 and emits SPIR-V 1.6 directly for Vulkan 1.3.

**[Documentation](https://github.com/JayArrowz/IspcSharp/wiki)** · **[38 runnable examples](https://raw.githubusercontent.com/wiki/JayArrowz/IspcSharp/assets/Cookbook.zip)** · **[Coming from ISPC?](https://github.com/JayArrowz/IspcSharp/wiki/ISPC-concept-map)**

## Quickstart

Add both packages to your `.csproj` inside `<Project>`. The [installation guide](https://github.com/JayArrowz/IspcSharp/wiki/Getting-started) uses the .NET 11 SDK and targets .NET 10.

```xml
<ItemGroup>
  <PackageReference Include="IspcSharp" Version="2.0.0" />
  <PackageReference Include="IspcSharp.Generators" Version="2.0.0"
                    OutputItemType="Analyzer" ReferenceOutputAssembly="false" PrivateAssets="all" />
</ItemGroup>
```

Replace `Program.cs` in a console project with this example and run `dotnet run -c Release`.

---
repo: "kommundsen/Conjecture"
name: "Conjecture"
description: "Property Testing library for .NET"
readmeQualityOk: true
url: "https://github.com/kommundsen/Conjecture"
homepage: "http://ommundsen.dev/Conjecture/"
language: "C#"
languages: ["C#"]
languagePcts: [100]
topics: ["mstest", "nunit", "property-testing", "xunit"]
stars: 5
forks: 1
openIssues: 3
closedIssues: 409
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-03-25T19:26:53Z"
lastCommitAt: "2026-12-29T10:28:55Z"
lastReleaseAt: "2026-04-22T20:34:00Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 73
maintainers: ["claude"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1191985945/3ddc97f6-880e-47cf-81da-7ed732abec57"
discussionCount: 5
---

## What is it?

[Hypothesis](https://github.com/HypothesisWorks/hypothesis)'s engine, reimagined for idiomatic C#. Write tests that describe *what* your code should do, and let Conjecture generate hundreds of random inputs to find the edge cases you'd never think of. When it finds a failure, it automatically **shrinks** the input to the smallest possible counterexample — no hand-written cases required.

## Install

Pick the adapter for your test framework:

```bash
dotnet add package Conjecture.Xunit.V3   # xUnit v3
dotnet add package Conjecture.NUnit      # NUnit
dotnet add package Conjecture.MSTest     # MSTest
```

## Quick Example

```csharp
using Conjecture;

public class SortTests
{
    [PropertyTest]
    public bool Sorting_is_idempotent(List<int> items)
    {
        List<int> sorted = items.OrderBy(x => x).ToList();
        List<int> sortedTwice = sorted.OrderBy(x => x).ToList();
        return sorted.SequenceEqual(sortedTwice);
    }
}
```

Run with `dotnet test`. Conjecture generates random lists, runs the property 100 times, and if it fails, shrinks the input to the minimal failing case.

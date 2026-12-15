---
repo: "StuDevLabs/mutato"
name: "mutato"
description: "Break your code on purpose"
readmeQualityOk: true
url: "https://github.com/StuDevLabs/mutato"
homepage: "https://mutato.dev"
language: "C#"
languages: ["C#"]
languagePcts: [71]
stars: 43
forks: 3
openIssues: 103
closedIssues: 304
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-06-30T10:57:31Z"
lastCommitAt: "2026-12-15T17:01:39Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "funded"]
healthScore: 95
undervaluedScore: 38
maintainers: ["slang25", "Evangelink"]
openGraphImageUrl: "https://opengraph.githubassets.com/63e4ec6c11f9482c0809ccf638b3d0aad085bc2341af23afe5330cf73b5671e0/StuDevLabs/mutato"
fundingLinks: ["GITHUB:https://github.com/slang25"]
---

# Mutato

**Break your code on purpose.** Mutation testing for .NET.

[Website](https://mutato.dev) · [Docs](https://mutato.dev/docs) · [Getting started](https://mutato.dev/docs/getting-started) · [How it works](https://mutato.dev/docs/how-it-works)

---

Your tests think they're good. **Mutato** breeds thousands of tiny, deliberate bugs — *mutants* —
into your code (a flipped `>=`, a swapped `+`, a deleted statement), reruns your suite against each
one, and reports which ones slipped past unnoticed.

A mutant your tests still pass with is a **survivor**: a real gap in your suite, hiding behind a
green checkmark. Line coverage tells you a line *ran*. Mutato tells you whether a test would
actually *notice* if that line were wrong.

> **Note**
>
> Mutato 0.9 is a preview. It runs end-to-end on real repositories (Polly, Humanizer, Shouldly,
> Brighter, SuperLinq and [many more](https://github.com/StuDevLabs/mutato/blob/HEAD/docs/)), but the command line, config file and report may
> still change before 1.0.

## Quick start

Requires the [.NET 10 SDK](https://dotnet.microsoft.com/download).

**1. Install the tool** from [nuget.org](https://www.nuget.org/packages/mutato):

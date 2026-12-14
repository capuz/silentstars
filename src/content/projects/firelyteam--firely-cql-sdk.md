---
repo: "FirelyTeam/firely-cql-sdk"
name: "firely-cql-sdk"
description: "This is NCQA's and Firely's official support SDK for working with CQL (Clinical Query Language) on the Microsoft .NET (dotnet) platform. It contains an engine for executing CQL/ELM, by turning the contents of CQL or ELM files into a .NET assembly so it can be called statically."
readmeQualityOk: true
url: "https://github.com/FirelyTeam/firely-cql-sdk"
homepage: "https://fire.ly/"
language: "C#"
languages: ["C#"]
languagePcts: [81]
topics: ["sdk", "cql", "fhir", "clinical-query-language"]
stars: 43
forks: 27
openIssues: 180
closedIssues: 771
watchers: 10
contributors: 33
recentReleases: 0
createdAt: "2023-03-02T17:27:49Z"
lastCommitAt: "2026-12-14T10:04:44Z"
lastReleaseAt: "2025-01-16T14:17:40Z"
status: "thriving"
tags: ["hidden_gem", "community_hub", "fork_magnet"]
healthScore: 96
undervaluedScore: 60
maintainers: ["baseTwo", "alexzautke", "leftonmars"]
openGraphImageUrl: "https://opengraph.githubassets.com/b497e457ebacdccffe790965a3cf732055d09de1ad0cd55d2d54fa545d018a37/FirelyTeam/firely-cql-sdk"
discussionCount: 26
---

## Introduction

This is NCQA's and Firely's official support SDK for working with [CQL][cql-spec] on the Microsoft .NET (dotnet) platform. It contains an engine for executing ELM,
and/or turning the contents of an ELM file into a .NET assembly so it can be called statically.

The engine has been tested by running it against the current NCQA HEDIS measures and CMS measures.
There is quite some variation in how CQL is written and interpreted,
so it is likely at this early stage that there will be deviations from other engines currently available.

## Target Frameworks

The SDK targets **.NET 10 (LTS)**, for the performance of its runtime and BCL (especially in LINQ, which CQL relies on heavily). All SDK packages (Hl7.Cql.\*) ship a single `net10.0` asset.

Applications running on a later .NET version can consume that asset as usual; applications on .NET 8 or earlier cannot, and must upgrade.

## Release Notes

This is release version 2.20.0 of the engine.

The release notes at [firely-cql-sdk/releases](https://github.com/FirelyTeam/firely-cql-sdk/releases) for each major version document changes and known issues.

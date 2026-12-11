---
repo: "MartinKuschnik/WmiLight"
name: "WmiLight"
description: "A simple and light wmi framework that supports native AOT."
readmeQualityOk: true
url: "https://github.com/MartinKuschnik/WmiLight"
language: "C#"
languages: ["C#"]
languagePcts: [99]
topics: ["wmi", "csharp", "dotnet", "windows", "windows-management-instrumentation"]
stars: 137
forks: 16
openIssues: 0
closedIssues: 46
watchers: 5
contributors: 7
recentReleases: 0
createdAt: "2015-02-06T19:28:10Z"
lastCommitAt: "2026-12-11T19:53:37Z"
lastReleaseAt: "2023-12-04T17:43:48Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded"]
healthScore: 76
undervaluedScore: 28
maintainers: ["MartinKuschnik", "ImmortalWhiteIsBack"]
openGraphImageUrl: "https://opengraph.githubassets.com/1efe0f31a23c7085b2fc1afef2c24413b9f6a68388d7a4d1d7f722a5a6ec7804/MartinKuschnik/WmiLight"
fundingLinks: ["GITHUB:https://github.com/MartinKuschnik"]
---

# WmiLight [](https://github.com/MartinKuschnik/WmiLight/actions/workflows/build.yml) [](https://www.nuget.org/packages/WmiLight/)

## What is WmiLight?
A simple and lightweight WMI framework for querying WMI, calling WMI methods, and subscribing to WMI events.
It's a subset of the System.Management.Instrumentation namespace.

## In which case should you use WmiLight?

The System.Management framework has some limitations:

* **Memory leaks on .NET Framework**: The .NET Framework version of System.Management leaks a small amount of memory on each remote operation. Use WmiLight if your application is a service or runs a long time and you're sending a lot of remote queries.

* **No Native AOT support**: System.Management does not support Native AOT deployment. Use WmiLight if you want to build Native AOT applications that interact with WMI.

## Installation

From your application project's directory, install [WmiLight](https://www.nuget.org/packages/WmiLight/) with the .NET CLI:

```sh
dotnet add package WmiLight
```

Or use Visual Studio's Package Manager Console:

```powershell
Install-Package WmiLight
```

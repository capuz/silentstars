---
repo: "lacsed/UltraDES"
name: "UltraDES"
description: "UltraDES is a library for modeling, analysis and control of Discrete Event Systems. It has been developed at LACSED | UFMG (http://www.lacsed.eng.ufmg.br)"
readmeQualityOk: true
url: "https://github.com/lacsed/UltraDES"
language: "C#"
languages: ["C#"]
languagePcts: [85]
stars: 22
forks: 10
openIssues: 0
closedIssues: 1
watchers: 4
contributors: 5
recentReleases: 0
createdAt: "2016-12-18T18:21:53Z"
lastCommitAt: "2026-12-05T19:35:45Z"
lastReleaseAt: "2020-07-31T18:30:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 90
undervaluedScore: 62
maintainers: ["lucasvra", "google-labs-jules[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8fda4656dca7f4b2ecf29a73ae6d00901cbd2c066cfacd5b5e3461306b837a33/lacsed/UltraDES"
---

## Before using UltraDES

Requirements: 
- Supported OS: Windows, MAC OS or Linux (Mono or .Net Core).
- Your computer must have a C# capable IDE (Visual Studio, VSCode, LinqPad, etc.).
- Download the latest version of UltraDES (https://github.com/lacsed/UltraDES.git), by clicking on *Clone or Download* and then *Download Zip*, or install the [UltraDES NuGet package](https://www.nuget.org/packages/UltraDES).

## First steps

- Extract all the files of the zip or tar.gz file in your working directory. 
- Double click on the *UltraDES.sln* file.
- Congratulations, you are ready to use UltraDES!

## What's new in 3.0.0

Version 3.0.0 (the next NuGet release) adds compositional and symbolic (BDD) supervisor synthesis, a CIF importer, detectability, bisimulation, and complete XML documentation. Two existing methods change behaviour: `SerializeAutomaton` writes the ULDS v1 format (legacy `BinaryFormatter` files still load), and opacity defaults to `X0 = { InitialState }`. See [CHANGELOG.md](https://github.com/lacsed/UltraDES/blob/HEAD/CHANGELOG.md) for the full list and migration notes.

Install or update the package with:

```bash
dotnet add package UltraDES
```

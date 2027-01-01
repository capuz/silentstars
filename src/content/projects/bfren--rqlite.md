---
repo: "bfren/rqlite"
name: "rqlite"
description: "Rqlite client for .NET."
readmeQualityOk: true
url: "https://github.com/bfren/rqlite"
language: "C#"
languages: ["C#"]
languagePcts: [99]
topics: ["csharp", "dotnet", "rqlite"]
stars: 8
forks: 2
openIssues: 2
closedIssues: 77
watchers: 2
contributors: 3
recentReleases: 6
createdAt: "2023-07-08T18:47:13Z"
lastCommitAt: "2027-01-01T11:41:12Z"
lastReleaseAt: "2026-12-30T10:53:37Z"
status: "thriving"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 99
undervaluedScore: 84
maintainers: ["claude", "bfren"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/664037900/d9bb10c5-a94c-4560-9838-4d41128f6180"
fundingLinks: ["GITHUB:https://github.com/bfren", "PATREON:https://patreon.com/bfren"]
---

# Rqlite .NET Client

  

Unofficial .NET client for [Rqlite](https://rqlite.io), download [NuGet package](https://nuget.org/packages/rqlite).

Documentation (including API explorer) is available [here](https://bfren.github.io/rqlite).

## Features

- Fully asynchronous throughout
- Configure multiple named connections in settings
- Execute (e.g. INSERT), Query and Scalar support
- Return query results as objects
- Use parameters with queries
- Support for transactions and multiple statements

## Getting Started

The simplest way to start testing is to use [Docker](https://docker.com):

```bash
# in a temporary directory of your choice
$ git clone https://github.com/bfren/rqlite .
$ chmod +x run.sh
$ ./run.sh

# in a new terminal
$ dotnet run --project apps/ReadmeApp
```

This will execute the code below (taken from ReadmeApp's `Program.cs` file).  You can see additional options and code in the ConsoleApp project.  To use this code in your own project, add the `Rqlite` and `Jeebs.Apps` packages, both with `--prerelease` so you get versions that work together.

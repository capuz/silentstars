---
repo: "TAGC/dotnet-setversion"
name: "dotnet-setversion"
description: ".NET Core CLI tool to update the version information in .NET Core *.csproj files"
readmeQualityOk: true
url: "https://github.com/TAGC/dotnet-setversion"
language: "C#"
languages: ["C#", "Shell"]
languagePcts: [79, 21]
topics: ["net-core", "csproj-tooling", "dotnet-cli", "versioning"]
stars: 80
forks: 16
openIssues: 0
closedIssues: 21
watchers: 3
contributors: 8
recentReleases: 0
createdAt: "2017-03-15T11:59:28Z"
lastCommitAt: "2026-12-01T21:53:09Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 98
undervaluedScore: 30
maintainers: ["TAGC"]
openGraphImageUrl: "https://opengraph.githubassets.com/24190d8029e9c69e42576b608090f870faaf424ced0af10be9c600d0990c9687/TAGC/dotnet-setversion"
---

**dotnet-setversion** is a simple .NET Core CLI tool used to update the version information within .NET Core `*.csproj` files.

It is based on [dotnet-gitversion](https://github.com/ah-/dotnet-gitversion), but is updated to work for the new `*.csproj` format instead of project.json, and relies on the version information being passed to it.

## Usage

Install **dotnet-setversion** as a global tool using the dotnet CLI:

```
$ dotnet tool install -g dotnet-setversion
```

If the command completed successfully, you're able to invoke **dotnet-setversion** in any directory like this:

```
$ setversion 0.1.2-beta0001
```

You can also update the version information of a specific project file by invoking like this:

```
$ setversion 0.1.2-beta0001 MyProject.csproj
```

### Recursive updates

If you happen to have a rather big repo including several project files and you want to update them all at once, you can use the `--recursive` option.  
This will update any project file in and below the current working directory.

```
$ setversion -r 0.1.2-beta0001
```

---
repo: "lextudio/openavalon"
name: "openavalon"
description: "OpenAvalon distribution of open source cross-platform UI frameworks"
readmeQualityOk: true
url: "https://github.com/lextudio/openavalon"
language: "Shell"
languages: ["Shell"]
languagePcts: [79]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-17T18:39:14Z"
lastCommitAt: "2026-12-18T22:18:42Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 47
maintainers: ["lextm"]
openGraphImageUrl: "https://opengraph.githubassets.com/f6063dd7dff06da35fa626b6b814768a4e11fa3c7d11245be66c2d0ac09a5adc/lextudio/openavalon"
---

# OpenAvalon

OpenAvalon publishes the coordinated LibreWPF, LibreWinForms, and ProGPU NuGet
package closure used by OpenDevelop and other preview consumers.

This is an integration and packaging repository. The framework source is pinned
through the `LibreWPF` submodule; OpenAvalon builds, verifies, and publishes one
version-aligned closure to lextudio GitHub Packages.

## Why XSG, NativeAOT, and F# matter

The closure is not only a version-alignment exercise. It carries three
framework capabilities that change what a WPF-style application can be.

### XAML Source Generator (XSG)

XSG compiles XAML into ordinary C# at build time instead of leaving it as BAML
for `System.Xaml` to load and reflect over at run time. That removes a large
reflection surface in a WPF application; under `x:DataType`, `{Binding}` paths
become typed accessors and a wrong path is a build error. It is also what makes
trimming and NativeAOT possible at all.

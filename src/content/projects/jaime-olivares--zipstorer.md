---
repo: "jaime-olivares/zipstorer"
name: "zipstorer"
description: "A Pure C# Class to Store Files in Zip"
readmeQualityOk: true
url: "https://github.com/jaime-olivares/zipstorer"
language: "C#"
languages: ["C#"]
languagePcts: [100]
topics: ["zip-storage", "compression", "nuget", "netstandard", "netframework", "cross-platform", "zip", "async-await", "deflate", "csharp"]
stars: 191
forks: 65
openIssues: 4
closedIssues: 45
watchers: 13
contributors: 12
recentReleases: 0
createdAt: "2015-09-17T04:29:17Z"
lastCommitAt: "2026-12-20T14:54:35Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 98
undervaluedScore: 38
maintainers: ["jaime-olivares"]
openGraphImageUrl: "https://opengraph.githubassets.com/6d4aceaf619539c653ed3a6affbf068805687e7fa97badacb34291d0881d747c/jaime-olivares/zipstorer"
---

# ZipStorer
A Pure C# class for storing files in Zip format

ZipStorer is a minimalistic cross-platform .NET library to create ZIP files and store/retrieve files to/from them. It supports Deflate compression and uncompressed Store entries; no other compression methods are supported.

## :warning: Breaking changes

- Since version 4.1, as part of a major reorganization of the source code, `ZipFileEntry` is no longer a nested class inside `ZipStorer`.
Therefore, you should not prefix it with `ZipStorer.` anymore.
- Version 5 implements major improvements: AES encryption, AOT support, improved Zip64 support

## Advantages and usage
ZipStorer has the following advantages:

* No Interop calls, increments portability to Mono and other non-Windows platforms
* Async methods for storing and extracting files 
* Support for Zip64 (file sizes > 4GB) 
* Support for UTF8 and CP 437 Encodings
* WinZip AES encryption (128 and 256)
* Trimming and Native AOT compatibility
* Available as a [nuget package](https://www.nuget.org/packages/ZipStorer/)

---
repo: "Source-Authors/vpc"
name: "vpc"
description: "Valve Project Creator is a tool to generate build systems for Visual Studio, Xbox 360, PlayStation 3, Xcode and Make"
readmeQualityOk: true
url: "https://github.com/Source-Authors/vpc"
language: "C++"
languages: ["C++"]
languagePcts: [95]
topics: ["valve-project-creator", "make", "solution-generator"]
stars: 13
forks: 4
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-03-25T11:47:17Z"
lastCommitAt: "2026-12-01T12:01:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 74
undervaluedScore: 57
maintainers: ["dimhotepus"]
openGraphImageUrl: "https://opengraph.githubassets.com/fe52e9340a8331be7f23ff92167add39dd55516a41eacd76c93978e19f839165/Source-Authors/vpc"
---

# Valve Project Creator

Valve Project Creator is a tool to generate build systems for Visual Studio, Xbox 360, PlayStation 3, Xcode and Make.

See https://developer.valvesoftware.com/wiki/Valve_Project_Creator

## Target platforms

Select the target platform with a command line switch, scripts test it with the
conditional of the same name.  ARM64 targets are separate platforms: `$WIN64`,
`$LINUX64` and `$OSX64` mean x86-64.

| Switch         | Conditional    | `$PLATSUBDIR`   | Generator          | Architecture |
|----------------|----------------|-----------------|--------------------|--------------|
| `/win32`       | `$WIN32`       | `\.`            | Visual Studio      | x86          |
| `/win64`       | `$WIN64`       | `\x64`          | Visual Studio      | x86-64       |
| `/winarm64`    | `$WINARM64`    | `\arm64`        | Visual Studio      | ARM64        |
| `/linux32`     | `$LINUX32`     | `\linux32`      | Make               | x86          |
| `/linux64`     | `$LINUX64`     | `\linux64`      | Make               | x86-64       |
| `/linuxarm64`  | `$LINUXARM64`  | `\linux_arm64`  | Make               | ARM64        |

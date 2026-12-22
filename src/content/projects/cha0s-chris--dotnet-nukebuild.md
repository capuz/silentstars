---
repo: "chA0s-Chris/dotnet-nukebuild"
name: "dotnet-nukebuild"
description: "Linux-based Docker image for building .NET Core applications using NUKE."
readmeQualityOk: true
url: "https://github.com/chA0s-Chris/dotnet-nukebuild"
language: "Shell"
languages: ["Shell", "Dockerfile"]
languagePcts: [55, 45]
topics: ["cicd", "continuous-integration", "docker", "dotnet", "dotnet-sdk", "nuke-build", "fallout-build"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 2
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2019-10-23T20:45:40Z"
lastCommitAt: "2026-12-22T12:48:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 92
undervaluedScore: 52
maintainers: ["chA0s-Chris"]
openGraphImageUrl: "https://opengraph.githubassets.com/ff4369f869914f9e090ef8a18ee7c282c41e901bb43bb3b374ec6cadd35d9c5d/chA0s-Chris/dotnet-nukebuild"
---

&style=for-the-badge)

# dotnet-nukebuild

A Linux-based Docker image intended to use with CI/CD servers for building .NET Core applications.

The image is tagged for the current .NET releases and is based on the corresponding official .NET SDK (Ubuntu flavor). 

## Tags

| Tags       | Status | SDK      | Runtime | Base            |
|------------|--------|----------|---------|-----------------|
| 11, latest | STS    | 11.0.101 | 11.0.1  | Ubuntu Resolute |
| 10         | LTS    | 10.0.405 | 10.0.16 | Ubuntu Noble    |

## Additional software

* Docker CLI 29.10.2
* kubectl 1.38.0
* [nuke](https://nuke.build) 10.1.0 as global tool
* [Fallout](https://fallout.build) 10.5.1 as global tool
* Azure Artifacts Credential Provider
* docker pushrm 1.9.0 ([Docker Push Readme](https://github.com/christian-korneck/docker-pushrm))
* git 2.53.0
* git-lfs 3.8.1
* .NET Aspire SDK
* Node.js 24.24.0

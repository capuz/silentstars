---
repo: "ASSERT-KTH/depclean"
name: "depclean"
description: "DepClean automatically detects and removes unused dependencies in Java Maven projects. Paper: https://dx.doi.org/10.1007/s10664-020-09914-8)"
readmeQualityOk: true
url: "https://github.com/ASSERT-KTH/depclean"
homepage: "https://assert-kth.github.io/depclean/"
language: "Java"
languages: ["Java"]
languagePcts: [93]
topics: ["java", "dependencies", "bytecode", "bloatware", "debloating", "maven-plugin"]
stars: 361
forks: 38
openIssues: 10
closedIssues: 90
watchers: 6
contributors: 24
recentReleases: 0
createdAt: "2019-11-29T10:19:44Z"
lastCommitAt: "2026-12-22T20:21:09Z"
lastReleaseAt: "2025-06-06T16:46:04Z"
status: "thriving"
tags: ["legacy_hero", "funded"]
healthScore: 96
undervaluedScore: 39
maintainers: ["renovate[bot]", "patbaumgartner", "cesarsotovalero"]
openGraphImageUrl: "https://opengraph.githubassets.com/731299d1fce27734722af2122946c8deb6b7e8bc17454ab02921c5c62ac1f6af/ASSERT-KTH/depclean"
fundingLinks: ["OPEN_COLLECTIVE:https://opencollective.com/assert-kth"]
---

# DepClean <img src="https://raw.githubusercontent.com/ASSERT-KTH/depclean/HEAD/.img/logo.svg" align="left" height="135px" alt="DepClean logo"/>

## Table of Contents

- [What is DepClean?](#what-is-depclean)
- [Usage](#usage)
- [Optional Parameters](#optional-parameters)
- [Maven Site report](#maven-site-report)
- [How does DepClean work?](#how-does-depclean-work)
- [Gradle Plugin](#gradle-plugin)
- [Installing and building from source](#installing-and-building-from-source)
- [Citation](#citation)
- [Contributing](#contributing)
- [License](#license)
- [Funding](#funding)

## What is DepClean?

**DepClean** is a Maven plugin that automatically detects and removes unused dependencies declared in a project's `pom.xml` file, imported transitively through other dependencies, and even those inherited from a parent POM.

It can be executed via the command line as a Maven goal or seamlessly integrated into the Maven build lifecycle (e.g., in CI/CD pipelines). 

Importantly, **DepClean does *not* modify your source code or original `pom.xml` file**.

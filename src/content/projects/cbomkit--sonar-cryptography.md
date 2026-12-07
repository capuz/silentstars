---
repo: "cbomkit/sonar-cryptography"
name: "sonar-cryptography"
description: "This repository contains a SonarQube Plugin that detects cryptographic assets in source code and generates CBOM."
readmeQualityOk: true
url: "https://github.com/cbomkit/sonar-cryptography"
language: "Java"
languages: ["Java"]
languagePcts: [95]
topics: ["cbom", "crypto-scanner", "post-quantum", "post-quantum-cryptography", "quantum-safe", "sbom", "sbom-tool", "sonar", "sonarqube", "cbom-tool"]
stars: 102
forks: 63
openIssues: 31
closedIssues: 50
watchers: 5
contributors: 14
recentReleases: 0
createdAt: "2024-06-10T07:41:48Z"
lastCommitAt: "2026-12-07T13:49:59Z"
lastReleaseAt: "2024-11-26T13:31:44Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 86
undervaluedScore: 47
maintainers: ["dependabot[bot]", "n1ckl0sk0rtge", "fynnth"]
openGraphImageUrl: "https://opengraph.githubassets.com/61240991cf65799a047c1986aebb6f7d73e40f19a5465a0001fd1e77a1e91574/cbomkit/sonar-cryptography"
discussionCount: 8
---

# Sonar Cryptography Plugin (CBOMkit-hyperion)

This repository contains a SonarQube Plugin that detects cryptographic assets
in source code and generates [CBOM](https://cyclonedx.org/capabilities/cbom/).
It is part of **the [CBOMKit](https://github.com/cbomkit) toolset**.

## Table of Contents

- [Version compatibility](#version-compatibility)
- [Supported languages and libraries](#supported-languages-and-libraries)
- [Installation](#installation)
- [Using](#using)
- [Example Output](#example-output)
- [Build](#build)
- [Help and troubleshooting](#help-and-troubleshooting)
- [Contribution Guidelines](#contribution-guidelines)
- [License](#license)

## Version compatibility

| Plugin Version  | SonarQube Version              |
|-----------------|--------------------------------|
| 1.8.0 (in development) | SonarQube 26.1 and up          |
| 1.3.7 to 1.7.x  | SonarQube 9.9 (LTS) and up     |
| 1.3.2 and 1.3.6 | SonarQube 9.8 (LTS) up to 10.8 | 
| 1.2.0 to 1.3.1  | SonarQube 9.8 (LTS) up to 10.4 |

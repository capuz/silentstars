---
repo: "OmniTrustILM/core"
name: "core"
description: "ILM - core of the platform managing certificate lifecycle management related tasks"
readmeQualityOk: true
url: "https://github.com/OmniTrustILM/core"
homepage: "https://omnitrust.com"
language: "Java"
languages: ["Java"]
languagePcts: [99]
topics: ["core", "certificate-management", "identity-lifecycle", "ilm", "microservice", "pki", "spring-boot", "certificate-lifecycle"]
stars: 15
forks: 21
openIssues: 387
closedIssues: 950
watchers: 1
contributors: 18
recentReleases: 0
createdAt: "2021-11-23T07:17:45Z"
lastCommitAt: "2026-12-18T15:03:02Z"
lastReleaseAt: "2022-10-15T15:51:52Z"
status: "thriving"
tags: ["legacy_hero", "funded", "fork_magnet"]
healthScore: 93
undervaluedScore: 81
maintainers: ["klaraf755", "lubomirw", "3keyroman"]
openGraphImageUrl: "https://opengraph.githubassets.com/3a10cf2bf8865c72fd34989c58c693756888de34046aba292237ee5ecdde0bfb/OmniTrustILM/core"
fundingLinks: ["GITHUB:https://github.com/OmniTrustILM", "CUSTOM:https://www.omnitrust.com"]
discussionCount: 0
---

# ILM Core

> This repository is part of the open source project ILM. You can find more information about the project at the [ILM](https://github.com/OmniTrustILM/ilm) repository, including the contribution guide.

`Core` provides the basic functionality for the ILM platform. It implements the logic for the certificate lifecycle management and handles all related tasks. You can think about it as a brain of the ILM platform.

There are two types of communication that the `Core` is responsible for:
- client requesting management operations on top of certificates and related objects
- `Connector` that provides the functionality for specific technologies

The management of certificates and cryptographic keys is abstracted through ILM objects called `Profiles`, such as:
- `RA Profile` - configuration of the service for certificate lifecycle management
- `Token Profile` - configuration of the cryptographic service and management of the keys
- `Compliance Profile` - compliance requirements for the certificates and related objects

For more information, refer to the [ILM documentation](https://docs.otilm.com).

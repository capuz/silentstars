---
repo: "cinnyapp/neurone"
name: "neurone"
description: "Client-Server SDK for Matrix protocol"
readmeQualityOk: true
url: "https://github.com/cinnyapp/neurone"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 14
forks: 2
openIssues: 1
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 9
createdAt: "2024-02-02T11:09:21Z"
lastCommitAt: "2026-12-28T14:28:14Z"
lastReleaseAt: "2026-12-17T14:16:13Z"
status: "thriving"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 90
undervaluedScore: 73
maintainers: ["ajbura", "kfiven", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/80d588125e598bac8db72787eea5607eddf521d949fdc1bf75dfdcd88692e8f7/cinnyapp/neurone"
fundingLinks: ["GITHUB:https://github.com/ajbura", "LIBERAPAY:https://liberapay.com/ajbura", "OPEN_COLLECTIVE:https://opencollective.com/cinny"]
---

# Neurone

A [Matrix](https://matrix.org) client-server SDK focusing on simplicity,
performance, composable architecture and independent spec-based development.

**Spec Compatibility**: v1.0 to [v1.20](https://spec.matrix.org/v1.20/client-server-api/)

## Scope

Neurone provides a low-level interface to the Matrix Client-Server API. 
It handles protocol communication and exposes the primitives needed to 
build Matrix clients, while leaving application-specific behavior to the
libraries and applications built on top of it.

Neurone does not aim to be a batteries-included client SDK. Features 
such as room state management, sync orchestration, message queues, retries, 
and UI-oriented abstractions should live in higher-level libraries where 
possible. The goal is to keep the core small and composable, so applications 
can choose how much functionality they need without inheriting a large framework.

## Used By

## Local development

Execute the following commands to build the package:

```
npm run build # Build package into lib directory
```

## License
Cinny Project  
Copyright © 2024–present Ajay Bura  
https://cinny.in

---
repo: "Nathanan07/TSC_JS-init"
name: "TSC_JS-init"
description: "Initialisation au js et tsc"
readmeQualityOk: true
url: "https://github.com/Nathanan07/TSC_JS-init"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
stars: 12
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-30T16:20:07Z"
lastCommitAt: "2026-12-08T13:44:54Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 9
maintainers: ["Nathanan07"]
openGraphImageUrl: "https://opengraph.githubassets.com/3a52f01b5c7454ce5a68d795fb9c3479dad99887dfe392c89c0d47acc4910dea/Nathanan07/TSC_JS-init"
---

# TSC_JS-init

A small TypeScript learning project containing introductory examples and a banking-account exercise. The main example models customers, current accounts and account operations.

## Features

- A `CompteCourant` class with a balance and an overdraft limit
- Credit and debit operations with basic amount validation
- Rejection of debits that exceed the configured overdraft limit
- An operation history recording dates, amounts and descriptions
- A `Personne` base class and a `Client` class that can hold multiple accounts
- A minimal “Hello World” TypeScript example

## Technology

- TypeScript
- Node.js (to execute the generated JavaScript)
- TypeScript compiler (`tsc`)

## Prerequisites

Install a current Node.js release and the TypeScript compiler. If TypeScript is not installed globally, it can be invoked with `npx` when available through your local tooling.

## Getting started

```bash
git clone https://github.com/Nathanan07/TSC_JS-init.git
cd TSC_JS-init
```

Compile the project:

```bash
npx tsc
```

The TypeScript configuration writes generated JavaScript to the `build/` directory. Run the banking exercise with:

```bash
node build/gestionBancair.js
```

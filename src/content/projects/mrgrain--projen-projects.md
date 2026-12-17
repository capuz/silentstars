---
repo: "mrgrain/projen-projects"
name: "projen-projects"
description: "Opinionated projen project types for everyone."
readmeQualityOk: true
url: "https://github.com/mrgrain/projen-projects"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 12
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2023-03-26T14:10:01Z"
lastCommitAt: "2026-12-17T10:26:12Z"
lastReleaseAt: "2023-04-16T14:03:34Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 86
undervaluedScore: 61
maintainers: ["mrgrain", "projen-builder[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/86d4431111036e8349bea97c598b799bd9b821eceb0e37ca572f41b66d153692/mrgrain/projen-projects"
---

# 

**Mr**grain **P**ro**J**en types.
Opinionated projen project types for everyone.

## Usage

```console
projen new --from mrpj construct
```

```console
projen new --from mrpj projen
```

```console
projen new --from mrpj ts
```

## Features

### Integration tests in other languages

Construct libraries are tested in TypeScript, but most users of a jsii library use it from another language.
Integration tests written in those languages catch problems that only appear there, for example a type that doesn't translate well.

Construct projects run Python and Go integration tests with [`integ-runner`](https://www.npmjs.com/package/@aws-cdk/integ-runner).
Every integration test is a CDK app in the test directory, named like `integ-lambda.py` or `integ_lambda.go`.
A language is only set up if the project publishes to it, with `publishToPypi` or `publishToGo`, and the test directory has tests for it.

Each language gets an `integ:python` or `integ:go` task and its own job in the build workflow.
The tests run against the packages built from the same commit, through a generated `Pipfile` or `go.mod`.
The build job updates `Pipfile.lock` and `go.sum` for them.

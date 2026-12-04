---
repo: "jdx/mr-boxington-action"
name: "mr-boxington-action"
description: "Set up mr boxington with GitHub Actions cache or an mbx cache server"
readmeQualityOk: true
url: "https://github.com/jdx/mr-boxington-action"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
stars: 10
forks: 4
openIssues: 0
closedIssues: 4
watchers: 1
contributors: 5
recentReleases: 5
createdAt: "2026-08-24T18:52:10Z"
lastCommitAt: "2026-12-04T19:56:54Z"
lastReleaseAt: "2026-10-04T01:05:36Z"
status: "thriving"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 99
undervaluedScore: 63
maintainers: ["jdx", "renovate[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0a948afb23e8e3ff9b1cc750457f39c6dbae8027a09740d21aa628e534bbcd6d/jdx/mr-boxington-action"
fundingLinks: ["GITHUB:https://github.com/jdx", "CUSTOM:https://jdx.dev"]
---

# mr-boxington-action

Set up [mr boxington](https://github.com/jdx/mr-boxington) and use its local
store directly or back it with GitHub Actions cache, an mbx-compatible server, or an S3
bucket. When
`version` is omitted, the action uses `mbx` from `PATH` and downloads the latest
release only when it is absent. Setting `version` always installs that release.

## Local filesystem

```yaml
steps:
  - uses: actions/checkout@v7
  - uses: jdx/mr-boxington-action@v1
    with:
      backend: local
  - run: mbx test --workspace
```

The local backend installs or reuses mbx and leaves its store on the filesystem without
configuring a remote transport or an upload/download phase. This is useful on
persistent runners and with volume actions that mount mbx's cache directory.

## GitHub Actions cache

```yaml
permissions:
  contents: read

steps:
  - uses: actions/checkout@v7
  - uses: jdx/mr-boxington-action@v1
  - run: mbx test --workspace
```

---
repo: "Putnami/putnami"
name: "putnami"
description: "Putnami: a deterministic, observable workspace toolchain and application framework for Go, TypeScript and Python."
readmeQualityOk: true
url: "https://github.com/Putnami/putnami"
language: "Go"
languages: ["Go"]
languagePcts: [80]
topics: ["build-system", "developer-tools", "go", "monorepo", "observability", "typescript"]
stars: 9
forks: 1
openIssues: 40
closedIssues: 829
watchers: 1
contributors: 2
recentReleases: 7
createdAt: "2026-10-01T12:14:57Z"
lastCommitAt: "2026-12-08T17:04:01Z"
lastReleaseAt: "2026-12-07T13:35:22Z"
status: "thriving"
tags: ["solo_builder", "release_machine", "under_pressure"]
healthScore: 99
undervaluedScore: 59
maintainers: ["putnami[bot]", "fdumay"]
openGraphImageUrl: "https://opengraph.githubassets.com/f3854c8d8129007e01388e7a347098f79862d881ff2e0b49629d89599784f184/Putnami/putnami"
---

Keep every service in one repository, in Go, TypeScript, Python, Java, Rust
and more. One CLI builds, tests and runs them all. Between Go and TypeScript,
Putnami generates the typed clients, so a broken call fails the build.

**Status:** 0.6.2 is the latest release. Before 1.0, a release can break what
the one before it did, and its notes say what to change. A failure in the
[supported core](#supported-core) is a bug:
[report it](https://github.com/putnami/putnami/issues/new?template=bug_report.md).

## Run it

On macOS or Linux, `amd64` or `arm64`, from an empty directory:

```bash
curl -fsSL https://putnami.dev/install.sh | bash
export PATH="$HOME/.putnami/bin:$PATH"
putnami init webapp
putnami serve webapp
```

Open the URL that `putnami serve` prints: a React web app, rendered on the
server, answers.

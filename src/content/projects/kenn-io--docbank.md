---
repo: "kenn-io/docbank"
name: "docbank"
description: "Local-first system of record for documents (PDFs, images, text files, etc.) for you and your agents"
readmeQualityOk: true
url: "https://github.com/kenn-io/docbank"
homepage: "https://docbank.ai"
language: "Go"
languages: ["Go"]
languagePcts: [82]
stars: 128
forks: 21
openIssues: 50
closedIssues: 83
watchers: 0
contributors: 11
recentReleases: 0
createdAt: "2026-07-07T14:57:26Z"
lastCommitAt: "2026-12-12T17:49:55Z"
lastReleaseAt: "2026-07-20T03:31:17Z"
status: "thriving"
tags: []
healthScore: 92
undervaluedScore: 31
maintainers: ["rodboev", "wesm", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/fe65b01b0fcbd03d378dd491981f66f3a792ebe4d2a1ecf0935c8ebfe430e654/kenn-io/docbank"
---

**Agent-native document system of record**

Docbank is an open-source document vault for people, applications, and agents.
It runs on your own machine. It imports files, email, photos, and recordings,
makes their text searchable, and keeps every version you save. When you need to
hand records to someone else, it exports the versions you checked.

Use it from the command line, a local web app, a terminal browser, or an
authenticated HTTP API, or connect an agent with `docbank mcp`. They all talk
to the daemon, a local background process that owns the vault. A Go application
can instead [embed a vault of its own](https://github.com/kenn-io/docbank/blob/HEAD/docs/embedding.md).

> **Alpha software.** Keep your own copies of anything irreplaceable, and
> verify a backup before you rely on it.

---
repo: "octomation/go-service"
name: "go-service"
description: "📐 Template for a typical service written in Go."
readmeQualityOk: true
url: "https://github.com/octomation/go-service"
homepage: "https://go-service.octolab.org/"
language: "Go"
languages: ["Go", "Shell", "Makefile"]
languagePcts: [36, 33, 28]
topics: ["go", "golang", "service", "template", "octolab", "hacktoberfest", "quick-start", "family--octolab", "theme--go-toolkit"]
stars: 7
forks: 0
openIssues: 22
closedIssues: 59
watchers: 1
contributors: 2
recentReleases: 5
createdAt: "2020-04-17T18:09:45Z"
lastCommitAt: "2020-04-17T18:09:45Z"
lastReleaseAt: "2026-12-21T14:44:54Z"
status: "archived"
tags: ["funded", "release_machine"]
healthScore: 59
undervaluedScore: 47
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/f9866d003de122bece56146b4df316c89b608f507423d19102a36c8521e7060f/octomation/go-service"
fundingLinks: ["CUSTOM:https://affiliate.notion.so/inlqolf5id34", "CUSTOM:https://airtable.com/invite/r/8eOiv4I4", "CUSTOM:https://m.do.co/c/b2a387de5da4", "CUSTOM:https://m.do.co/c/00f73acd0fc8"]
discussionCount: 0
---

# 📐 Typical Go service

Template for a typical service written in Go.

## 🛫 Quick start

```bash
$ make setup
$ make help

$ make find-todos
$ make test lint
$ TIMEOUT=5s make test-with-coverage
```

```bash
$ alias run=./Taskfile
$ run refresh
$ run help

$ run docs # === `run docs install -- build -- start`
$ run docs npm ci
$ run docs npm i nextra@latest

$ run tools go install tool
$ run tools golangci-lint --version -- mockgen --version
$ run which goimports golangci-lint govulncheck mockgen
```

```bash
$ make tools
$ source bin/activate

$ which goimports
$ goimports -local $(go list -m) -w ./...
```

```bash
$ make go-1.26 # or go-1.27
/src# make go-env 2>/dev/null | grep GOVERSION
# GOVERSION:   1.26.12
/src# make test
```

## 💡 Idea

Define a powerful template that quickly creates a new Go service.
Not only does it provide a starting point for new projects,
but it comes equipped with pre-configured ci/cd and inventory.

```bash
$ server run &
$ client hello World
Hello, World!
$ client sign
```

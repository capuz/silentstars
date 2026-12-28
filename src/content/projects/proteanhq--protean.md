---
repo: "proteanhq/protean"
name: "protean"
description: "The Python framework for domain-driven systems"
readmeQualityOk: true
url: "https://github.com/proteanhq/protean"
homepage: "https://proteanhq.com"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["python", "domain-driven-design", "ports-and-adapters", "cqrs", "framework"]
stars: 48
forks: 37
openIssues: 154
closedIssues: 1279
watchers: 7
contributors: 12
recentReleases: 0
createdAt: "2018-07-15T12:51:10Z"
lastCommitAt: "2026-12-28T15:16:14Z"
lastReleaseAt: "2019-10-18T00:42:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 98
undervaluedScore: 62
maintainers: ["fullyautonomix", "subhashb", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/141027053/f4e6b1e6-ae33-43ac-a639-c5636bfa0b1e"
discussionCount: 18
---

# Protean

**Protean** is an opinionated Python framework for building event-driven applications with Domain-Driven Design — aggregates, CQRS, and event sourcing are first-class, and your domain logic stays independent of the database, broker, and API you run it on.

**🗺️ Roadmap:** [where Protean is headed next](https://github.com/proteanhq/protean/discussions/1356), and the [current milestone](https://github.com/proteanhq/protean/milestones) for the issue-by-issue detail.

## Installation

Protean is available on PyPI:

```console
$ pip install protean
```

Protean officially supports Python 3.12+.

## Quick Start

A command flows to its handler, the aggregate raises an event, an event
handler reacts, and a projector keeps a read-optimized feed in sync, all
wired by the domain, independent of infrastructure:

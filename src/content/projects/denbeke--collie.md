---
repo: "DenBeke/collie"
name: "collie"
description: "Dynamic Consistency Boundaries (DCB) event sourcing for Go, with PostgreSQL event store."
readmeQualityOk: true
url: "https://github.com/DenBeke/collie"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["cqrs", "dcb", "dynamic-consistency-boundary", "event-sourcing", "event-store", "go", "golang", "postgresql"]
stars: 10
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-16T14:55:22Z"
lastCommitAt: "2026-12-22T20:12:36Z"
status: "thriving"
tags: []
healthScore: 74
undervaluedScore: 40
maintainers: ["DenBeke"]
openGraphImageUrl: "https://opengraph.githubassets.com/d2a05132e8b9d5641590c526328ac49e78c2de999e9b0052efa727bab62ed6a0/DenBeke/collie"
---

# Collie: DCB event sourcing for Go

A Go implementation of [Dynamic Consistency Boundaries](https://dcb.events/) (DCB) event sourcing, including a Postgres event store implementation.

Classic event sourcing fixes its consistency boundaries at design time: one aggregate, one stream, and a rule that spans two aggregates needs a saga. With DCB there are no more aggregates and no more streams. There is one global log of events, every event carries tags, and every decision names the events it depends on with a query. An append is refused when a matching event arrived after the decision read the log.

That is also where the name "Collie" comes from: instead of fixed fences that keep sheep together, a border collie decides dynamically which sheep to round up.

⚠ This is my own experimental implementation of the DCB spec.  
It's currently running stable on one of my own projects (20 million events in the store, increasing every day). But I keep on improving on the interface and the design. I hope to inspire people with this project, and I hope people will start using it, however, which means that sometimes I might break the interfaces to make it even better 😉.

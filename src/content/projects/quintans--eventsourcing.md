---
repo: "quintans/eventsourcing"
name: "eventsourcing"
description: "implementing database event store and projections"
readmeQualityOk: true
url: "https://github.com/quintans/eventsourcing"
language: "Go"
languages: ["Go"]
languagePcts: [100]
stars: 15
forks: 2
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2020-05-17T10:34:30Z"
lastCommitAt: "2026-12-28T16:14:17Z"
lastReleaseAt: "2020-09-29T19:25:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 85
undervaluedScore: 43
maintainers: ["quintans"]
openGraphImageUrl: "https://opengraph.githubassets.com/8029a484d3b43bf0d5f7fd147d97ec054d8f2eede355b237c81c50401562de09/quintans/eventsourcing"
---

# Event Sourcing

An event sourcing library that uses a database as the event store, with the infrastructure to stream events to a message bus and build projections (CQRS).

## Introduction

This project implements an event store that can be used with Event Sourcing + CQRS architecture patterns, where the write and read sides can scale independently.

The library provides a common interface to store domain events in databases (MongoDB, MySQL, PostgreSQL) and stream events to message buses (NATS, Kafka) for consumption by projections.

Beyond the event store and streaming capabilities, this project includes complete infrastructure for building and managing projections.

> **Note**: Creating projections may take hours or days depending on event history volume. It's recommended to create projections using a blue/green deployment strategy.

## Requirements

- Go 1.27 or later. The library uses generic methods.
- One of the supported databases. Change streaming needs MongoDB as a replica set, PostgreSQL with `wal_level=logical`, or MySQL/MariaDB with row based binary logs.

```sh
go get github.com/quintans/eventsourcing
```

---
repo: "open-solid/ddd-cqs-rest-api-demo"
name: "ddd-cqs-rest-api-demo"
description: "Domain-Driven Design / Command Query Separation / Rest OpenApi / Demo"
readmeQualityOk: true
url: "https://github.com/open-solid/ddd-cqs-rest-api-demo"
language: "PHP"
languages: ["PHP"]
languagePcts: [94]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2023-10-21T13:38:58Z"
lastCommitAt: "2026-12-16T14:46:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 58
maintainers: ["yceruto"]
openGraphImageUrl: "https://opengraph.githubassets.com/eb7d556bd19be77c3797ec80292389f4880cc57b3f4820fe14db802796a1c063/open-solid/ddd-cqs-rest-api-demo"
---

# ddd-cqs-rest-api-demo

This project is a demo of the [OpenSolid](https://github.com/open-solid/core)
approach on Symfony: a modular architecture with DDD building blocks.

The `Store/Product` module is the reference module. It has three layers:

- `Domain`: the `Product` aggregate, its value objects, events and errors,
  and the `ProductMetrics` read model.
- `Application`: the use cases (create, update, delete, find, search). Each use
  case is a command or a query with its handler. It also has the product
  metrics: a projection that the product events keep up to date for the
  dashboard.
- `Infrastructure`: the Doctrine repositories, the XML mappings and the
  projector of the product metrics.

The `Platform/Activity` module is the activity log. One subscriber gets the
domain events of all modules and records each event: its name, its payload and
its time.
The `Activity` page of the admin shows the log, with an event filter and the
payload of each activity.

The app runs on FrankenPHP in Docker, in the worker mode, and stores the data
in SQLite. Symfony Messenger sends the domain events to its Doctrine transport,
and a Messenger worker runs their subscribers.

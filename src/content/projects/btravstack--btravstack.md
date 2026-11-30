---
repo: "btravstack/btravstack"
name: "btravstack"
description: "A backend framework for Node.js and TypeScript — dependency injection the compiler proves, errors as values instead of exceptions, and HTTP, Temporal or AMQP behind one lifecycle."
readmeQualityOk: true
url: "https://github.com/btravstack/btravstack"
homepage: "https://btravstack.github.io/btravstack/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["dependency-injection", "framework", "graceful-shutdown", "inversion-of-control", "kubernetes", "nodejs", "orpc", "rabbitmq", "result-type", "temporalio"]
stars: 5
forks: 0
openIssues: 2
closedIssues: 280
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-10T07:13:28Z"
lastCommitAt: "2026-11-30T12:42:58Z"
lastReleaseAt: "2026-08-26T00:07:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 59
maintainers: ["btravers", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9cfd411a50ce5e34c5ffa8346b6fe891117e45b69edb2c2088ef6394e7dc10b6/btravstack/btravstack"
---

# btravstack

**A backend framework for [Node.js](https://nodejs.org/) and
[TypeScript](https://www.typescriptlang.org/) — dependency injection the
compiler proves, errors as values instead of exceptions, and a process that
shuts down the way Kubernetes expects.**

[**Documentation**](https://btravstack.github.io/btravstack/) · [**Get Started**](https://btravstack.github.io/btravstack/tutorial/getting-started) · [**Why btravstack?**](https://btravstack.github.io/btravstack/explanation/why-btravstack)

btravstack is the layer between your business logic and the process it runs in.
You build an application out of **ports and providers**, and the compiler checks
that everything one needs, another supplies. A **starter** then brings the
transport — an HTTP server, a Temporal worker, an AMQP consumer — and the
framework owns boot, readiness and shutdown.

It is **not** a full-stack framework: no ORM, no templating, no frontend. What
it replaces is the `main.ts` every backend writes by hand and gets subtly wrong.

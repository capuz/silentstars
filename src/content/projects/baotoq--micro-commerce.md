---
repo: "baotoq/micro-commerce"
name: "micro-commerce"
description: ".NET 10 .NET Aspire"
readmeQualityOk: true
url: "https://github.com/baotoq/micro-commerce"
language: "TypeScript"
languages: ["TypeScript", "C#"]
languagePcts: [27, 27]
topics: ["aspnet-core", "k8s", "entity-framework-core", "kubernetes", "elasticsearch", "elk-stack", "net-aspire", "fluxcd"]
stars: 100
forks: 26
openIssues: 0
closedIssues: 71
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2020-03-14T16:19:27Z"
lastCommitAt: "2026-12-28T14:38:59Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 100
undervaluedScore: 49
maintainers: ["claude", "baotoq"]
openGraphImageUrl: "https://opengraph.githubassets.com/cebaec08f9b3a5ee33fe96f7a20d57141bd59d069f4f47b1a898f8f355172470/baotoq/micro-commerce"
---

# MicroCommerce

A simple online shop of seven small services in five languages, each with its own database: see [the specs](https://github.com/baotoq/micro-commerce/blob/HEAD/specs/README.md).

| Service | Does | Written in |
|---------|------|------------|
| Catalog | Products, Categories, search, recommendations | Python, FastAPI |
| Cart | What a Buyer wants to buy | C#, FastEndpoints |
| Inventory | Stock, and the units held for Orders | C#, FastEndpoints |
| Checkout | Orders, and the saga that sees each through | Go, Kratos |
| Payment | Payment Attempts and Refunds, simulated | TypeScript, Fastify |
| Notifications | The bell and the emails | Go, Kratos |
| Media | Product images | Rust, axum |

Around them are a React web app, PostgreSQL, Temporal, Dapr on Redis, and Keycloak. Aspire starts everything. The domain vocabulary is in [CONTEXT.md](https://github.com/baotoq/micro-commerce/blob/HEAD/CONTEXT.md) and the
engineering rules are in [the constitution](https://github.com/baotoq/micro-commerce/blob/HEAD/.specify/memory/constitution.md).

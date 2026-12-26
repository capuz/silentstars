---
repo: "SELISEdigitalplatforms/blocks-genesis-net"
name: "blocks-genesis-net"
description: "For .net apps. Provides shared backend bootstrap and infrastructure services—including caching, database access, token validation, Key Vault secret retrieval, and Service Bus connectivity—so application services do not need to implement these concerns independently."
readmeQualityOk: true
url: "https://github.com/SELISEdigitalplatforms/blocks-genesis-net"
homepage: "https://seliseblocks.com"
language: "C#"
languages: ["C#"]
languagePcts: [100]
topics: ["blocks", "csharp", "dotnet", "framework", "genesis", "microservices", "nuget", "open-source", "sdk", "seliseblocks"]
stars: 40
forks: 2
openIssues: 4
closedIssues: 19
watchers: 1
contributors: 22
recentReleases: 0
createdAt: "2024-06-05T08:51:14Z"
lastCommitAt: "2026-12-26T10:30:31Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 94
undervaluedScore: 57
maintainers: ["kazi-lakit", "asifrafeen", "blocksagent"]
openGraphImageUrl: "https://opengraph.githubassets.com/3f31222c0c4aaa825fb67c09fb36743b94d11a73c4b1be0dee67db57b5c40bc3/SELISEdigitalplatforms/blocks-genesis-net"
---

# Blocks Genesis for .NET

SELISE `<blocks />` Genesis is the .NET service foundation used by Blocks microservices. It packages application bootstrap, configuration and secrets loading, JWT authentication, multi-tenant request handling, MongoDB access, Redis caching, Azure Service Bus and RabbitMQ messaging, gRPC plumbing, and observability (logs, metrics, traces) behind a small set of entry points.

## Packages

| Package | Project | Description |
|---|---|---|
| `SeliseBlocks.Genesis` | `src/Genesis` | The core service foundation described in this document |
| `SeliseBlocks.LMT.Client` | `src/Blocks.LMT.Client` | Standalone logging and tracing client with Azure Service Bus and RabbitMQ transports, consumed by Genesis and usable on its own |

Package documentation lives next to each project: [src/Genesis/README.md](https://github.com/SELISEdigitalplatforms/blocks-genesis-net/blob/HEAD/src/Genesis/README.md) and the `SeliseBlocks.LMT.Client` README in `src/Blocks.LMT.Client`.

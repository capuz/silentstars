---
repo: "Kuestenlogik/Bowire"
name: "Bowire"
description: "The API workbench that embeds in your own service. gRPC, REST, GraphQL, MQTT, SignalR, WebSocket, MCP and more - embedded in ASP.NET or as a standalone CLI."
readmeQualityOk: true
url: "https://github.com/Kuestenlogik/Bowire"
homepage: "https://bowire.io"
language: "C#"
languages: ["C#", "JavaScript"]
languagePcts: [62, 29]
topics: ["api-client", "api-testing", "api-workbench", "csharp", "developer-tools", "dotnet", "graphql", "grpc", "http-client", "mcp"]
stars: 16
forks: 1
openIssues: 35
closedIssues: 802
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-05-02T20:06:21Z"
lastCommitAt: "2026-12-30T05:27:03Z"
lastReleaseAt: "2026-12-30T02:06:13Z"
status: "thriving"
tags: ["hidden_gem", "release_machine", "community_hub"]
healthScore: 99
undervaluedScore: 63
maintainers: ["thomas-stegemann", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/74fbe5dae17e1310900b5380b69c78bac1200af61daf4e1a9d877f207bd9354b/Kuestenlogik/Bowire"
discussionCount: 27
postedAt: "2026-07-17T06:06:24.975Z"
---

# Bowire

**The API workbench that embeds in your own service.** gRPC, REST, GraphQL, JSON-RPC, SignalR, WebSocket, SSE, MQTT, Socket.IO, MCP, OData, AsyncAPI, AMQP, Kafka, Akka.NET, NATS, SOAP, Pulsar — run against any service URL with zero code changes.

[Quickstart](https://bowire.io/quickstart.html) · [Features](https://bowire.io/features.html) · [Why Bowire](https://bowire.io/why-bowire.html) · [Docs](https://bowire.io/docs/) · [Downloads](https://bowire.io/downloads.html) · [Bootcamp](https://bowire.io/bootcamp/)

## Install

```bash
# .NET tool (cross-platform, recommended)
dotnet tool install -g Kuestenlogik.Bowire.Tool
```

Windows MSIs, portable ZIPs, Docker images, `winget install Kuestenlogik.Bowire`, and `choco install bowire` — with a Homebrew tap still pending — all listed on the [Downloads page](https://bowire.io/downloads.html). It's the source of truth for what's available right now.

→ **[5-minute Quickstart](https://bowire.io/quickstart.html)** for the first call against your own service.

## Embedded mode

Mount the workbench inside an existing ASP.NET host:

```bash
dotnet add package Kuestenlogik.Bowire
```

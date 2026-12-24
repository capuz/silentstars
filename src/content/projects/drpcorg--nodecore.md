---
repo: "drpcorg/nodecore"
name: "nodecore"
description: "A fault-tolerant, API-agnostic RPC load balancer for blockchain APIs."
readmeQualityOk: true
url: "https://github.com/drpcorg/nodecore"
homepage: "https://drpc.org/nodecore-open-source-rpc-infrastructure"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["blockchain", "json-rpc", "load-balancer", "rpc", "ethereum", "evm", "go", "golang", "proxy"]
stars: 68
forks: 22
openIssues: 3
closedIssues: 18
watchers: 7
contributors: 23
recentReleases: 0
createdAt: "2025-03-10T13:19:29Z"
lastCommitAt: "2026-12-24T10:50:43Z"
lastReleaseAt: "2026-04-16T15:53:29Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 96
undervaluedScore: 54
maintainers: ["KirillPamPam", "dependabot[bot]", "mxssl"]
openGraphImageUrl: "https://opengraph.githubassets.com/24c820f3e846c89b9341533213cdb726198aa75d04434792846a564b8eb6192b/drpcorg/nodecore"
---

# Nodecore

A fault-tolerant, API-agnostic RPC load balancer for blockchain APIs.

> **⚠️ Project status**: nodecore is still under active development. Expect frequent updates and improvements as the project evolves.

## What is nodecore

nodecore sits in front of your blockchain RPC providers and intelligently distributes requests across them, optimizing for performance metrics such as latency, throughput, and error rate. It continuously scores upstreams in real time and routes each request to the one best able to serve it — with caching, hedging, retries, rate-limiting, and quorum verification layered in.

nodecore is **API/protocol-agnostic**: it is not tied to a single RPC shape. It speaks JSON-RPC, WebSocket, REST, and gRPC interfaces, so it can front any blockchain API rather than only EVM JSON-RPC.

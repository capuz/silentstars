---
repo: "Tektii/trading-gateway"
name: "trading-gateway"
description: "Unified trading API gateway — one REST + WebSocket interface for any broker. Built in Rust."
readmeQualityOk: true
url: "https://github.com/Tektii/trading-gateway"
homepage: "https://tektii.github.io/trading-gateway"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["algorithmic-trading", "broker-api", "fintech", "market-data", "order-management", "rest-api", "rust", "trading-api", "trading-bot", "trading-gateway"]
stars: 5
forks: 1
openIssues: 26
closedIssues: 39
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-03-31T08:54:02Z"
lastCommitAt: "2026-12-29T17:07:21Z"
lastReleaseAt: "2026-12-23T08:05:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 81
undervaluedScore: 70
maintainers: ["JoshKneale", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1197017430/1c57ff1a-b25c-44f7-b98d-b41b3218d15b"
discussionCount: 0
---

# Trading Gateway

One API. Any broker. Backtesting included.

Built in Rust. Language-agnostic — anything that speaks HTTP can connect.

Source-available under [Elastic License 2.0](https://github.com/Tektii/trading-gateway/blob/HEAD/LICENSE) — free to use, self-host, and embed.

## Get Started

No credentials needed — the built-in mock broker lets you try the full API immediately:

```bash
docker run -e GATEWAY_PROVIDER=mock -e ENABLE_SWAGGER=true -p 8080:8080 \
  ghcr.io/tektii/gateway:latest
```

```bash
# Check your (simulated) account
curl http://localhost:8080/v1/account

# Place an order
curl -X POST http://localhost:8080/v1/orders \
  -H "Content-Type: application/json" \
  -d '{"symbol": "AAPL", "side": "BUY", "quantity": "10", "order_type": "MARKET"}'

# View your position
curl http://localhost:8080/v1/positions
```

Explore the interactive API docs at [localhost:8080/swagger-ui](http://localhost:8080/swagger-ui). Ready to connect a real broker? See [Quick Start](#quick-start).

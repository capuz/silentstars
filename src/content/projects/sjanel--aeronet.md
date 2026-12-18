---
repo: "sjanel/aeronet"
name: "aeronet"
description: "Modern, fast and ergonomic C++ HTTP/1.1, HTTP/2 and WebSocket server & client library for Linux, macOS and Windows, perfect for microservices."
readmeQualityOk: true
url: "https://github.com/sjanel/aeronet"
language: "C++"
languages: ["C++"]
languagePcts: [94]
topics: ["cpp", "cpp23", "http-server", "linux", "epoll-server", "minimal-dependencies", "modular", "library", "server-library", "websocket"]
stars: 49
forks: 1
openIssues: 8
closedIssues: 79
watchers: 1
contributors: 2
recentReleases: 3
createdAt: "2025-09-19T19:06:31Z"
lastCommitAt: "2026-12-18T21:24:33Z"
lastReleaseAt: "2026-12-04T23:12:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 58
maintainers: ["sjanel", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ec94ce152f86aff625c00f02d2896b7a32dd5a5bae0b15844414c33b376fb234/sjanel/aeronet"
---

# aeronet

## Why aeronet?

**aeronet** is a modern, fast, modular and ergonomic HTTP / WebSocket C++ **client & server** library for **Linux**, **macOS** and **Windows** focused on predictable performance, explicit control and minimal dependencies.

- **Fast & predictable**: edge‑triggered reactor model, zero/low‑allocation hot paths and minimal copies, horizontal scaling with port reuse. In CI benchmarks `aeronet` ranks among the [fastest tested implementations](#performance-at-a-glance) across multiple realistic scenarios.
- **Modular & opt‑in**: enable only the features you need at compile time to minimize binary size and dependencies.
- **Ergonomic**: easy API, automatic features (encoding, telemetry), RAII listener setup with sync / async server lifetime control, developer friendly with no hidden global state, no macros.
- **Configurable**: extensive dynamic configuration with reasonable defaults, per path options and middleware helpers, run-time router / config updates.
- **Standards compliant**: HTTP/1.1, HTTP/2, WebSocket, Compression, Streaming, Trailers, TLS, CORS, Range & Conditional Requests, Static files, URL Decoding, multipart/form-data, etc.

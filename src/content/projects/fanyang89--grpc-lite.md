---
repo: "fanyang89/grpc-lite"
name: "grpc-lite"
description: "A minimalist gRPC implementation written in Zig"
readmeQualityOk: true
url: "https://github.com/fanyang89/grpc-lite"
homepage: "https://fanyang89.github.io/grpc-lite/"
language: "Zig"
languages: ["Zig"]
languagePcts: [74]
topics: ["grpc", "grpc-client", "grpc-server", "zig", "zig-library", "ziglang"]
stars: 7
forks: 1
openIssues: 6
closedIssues: 16
watchers: 0
contributors: 3
recentReleases: 5
createdAt: "2026-03-30T11:12:51Z"
lastCommitAt: "2026-12-14T09:36:33Z"
lastReleaseAt: "2026-12-02T11:54:46Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 92
undervaluedScore: 72
maintainers: ["fanyang89", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/3f7b4fdcd5f426b1094f756ec31df22d2946d90e12f4d12423500e80dfbf6eb9/fanyang89/grpc-lite"
---

# grpc-lite

A lightweight, streaming-first gRPC runtime for Zig with stable C and focused C++ APIs.

grpc-lite delegates HTTP/2 framing, HPACK, stream state, and flow control to nghttp2;
libxev owns sockets and event loops. The transport keeps protobuf optional and exposes raw
wire bytes, explicit allocators, deterministic teardown, and bounded backpressure.

## Highlights

| Transport | Runtime | Integration |
| --- | --- | --- |
| Unary and full-duplex streaming | Persistent multiplexed channels | Raw Zig and stable C APIs |
| Cleartext HTTP/2 and optional native Zig TLS | A/AAAA DNS through c-ares | Typed zig-protobuf adapters |
| Deadlines and cancellation | GOAWAY replacement and reconnect | Focused grpcpp-shaped C++ facade |
| ASCII and binary metadata | Graceful server drain | CMake builds from release-generated C without Zig |
| Per-message identity or gzip | Multi-reactor Linux servers | Generated C++ service glue |

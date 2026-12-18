---
repo: "mahmoudimus/MicroProxy"
name: "MicroProxy"
description: "A zero-dependency LittleProxy successor built on Loom instead of Netty, with formally verified crypto."
readmeQualityOk: true
url: "https://github.com/mahmoudimus/MicroProxy"
homepage: "https://mahmoudimus.github.io/MicroProxy/"
language: "Java"
languages: ["Java"]
languagePcts: [56]
topics: ["envoyproxy", "jvm", "littleproxy", "proxy", "proxy-server", "dafny", "formal-verification", "formally-verified", "formally-verified-code", "http2"]
stars: 13
forks: 1
openIssues: 4
closedIssues: 25
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-08T17:55:06Z"
lastCommitAt: "2026-12-18T22:24:20Z"
lastReleaseAt: "2026-11-05T01:16:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 58
maintainers: ["mahmoudimus", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f9fd6e5a5abf0e7903c06ee8ba7a57b65c46b621c222838c57d9a29cac451593/mahmoudimus/MicroProxy"
---

# MicroProxy

MicroProxy is an HTTP/HTTPS proxy for Java that can intercept and rewrite traffic: HTTP/1,
HTTP/2, HTTP/3 over its own QUIC, SOCKS, CONNECT-UDP and TLS interception, with Envoy-compatible
access logs, stats and admin API, mitmproxy-style addons, and Starlark scripting. It is a port of
[LittleProxy](https://github.com/LittleProxy/LittleProxy) that drops Netty: each connection runs
on its own **virtual thread** (Project Loom) with plain blocking socket I/O, on JDK 21 or newer,
and exposes LittleProxy's filter API.

## Functionally verified cryptographic implementations with documented trust assumptions

HKDF, SHAKE128/256 and ML-KEM-768 use Java generated from functionally verified Dafny implementations.
The packaged Java is checked against the generated artifacts. Compiler/runtime, reviewed
Java facades and selected JDK primitives remain explicit trust boundaries.

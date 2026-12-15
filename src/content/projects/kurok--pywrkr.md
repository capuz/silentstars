---
repo: "kurok/pywrkr"
name: "pywrkr"
description: "A fast, async Python HTTP benchmarking tool inspired by wrk and Apache ab. Supports concurrent connections, latency breakdown,      percentile stats, SLO thresholds, rate limiting, scripted scenarios, live TUI dashboard, multi-URL testing, distributed master/worker   mode, and observability export (OpenTelemetry, Prometheus)."
readmeQualityOk: true
url: "https://github.com/kurok/pywrkr"
homepage: "https://github.com/kurok/pywrkr"
language: "Python"
languages: ["Python"]
languagePcts: [95]
stars: 5
forks: 3
openIssues: 6
closedIssues: 123
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-03-11T09:32:11Z"
lastCommitAt: "2026-12-15T09:54:33Z"
lastReleaseAt: "2026-03-12T18:21:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 79
maintainers: ["kurok", "ingijy"]
openGraphImageUrl: "https://opengraph.githubassets.com/6dcccd567c662e14c6edd4be0806cff57ac34f7ceacdf79aef45a11017bc754d/kurok/pywrkr"
discussionCount: 2
---

# pywrkr

**Load-test any HTTP endpoint in one command — and get wrk/ab-grade numbers without the wrk/ab setup.** `pywrkr` is a pure-Python benchmarking CLI: point it at a URL and get latency percentiles (p50–p99.99; p99.9 from 1,000 samples, p99.99 from 10,000), a throughput timeline, status/error breakdowns, and CI-ready SLO checks.

Five load modes (duration, fixed-count, virtual users, constant rate, traffic profiles), HAR-file import to turn a browser recording into a test, and OpenTelemetry / Prometheus export — no JVM, no YAML, no cluster.

## Demo

## Install

```bash
pip install pywrkr
```

## Minimal example

```bash
# 10 connections, 5-second benchmark
pywrkr https://example.com -c 10 -d 5
```

That's it. Add `--json results.json`, `-w report.html`, `--threshold "p95<300ms"`, or `-u 1000` for virtual users when you need more — see [Quick Start](#quick-start) below.

> **See also:** [awesome-http-benchmark](https://github.com/denji/awesome-http-benchmark) — a curated list of HTTP(S) load & benchmarking tools (wrk, ab, k6, vegeta, …) where pywrkr fits in.

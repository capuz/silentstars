---
repo: "mwigge/tumult"
name: "tumult"
description: "Rust-native resilience intelligence platform: chaos experiments, load and performance runs, OpenTelemetry telemetry and manual records go into one DuckDB lake, and scores, risks, verdicts, forecasts, the Star Map and evidence reports (DORA, NIS2, PCI-DSS) come out of it."
readmeQualityOk: true
url: "https://github.com/mwigge/tumult"
homepage: "https://tumult.rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [79]
topics: ["chaos-engineering", "compliance", "devops", "docker", "duckdb", "fault-injection", "kubernetes", "observability", "opentelemetry", "platform-engineering"]
stars: 15
forks: 0
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-03-29T18:36:54Z"
lastCommitAt: "2026-12-08T17:59:50Z"
lastReleaseAt: "2026-07-04T09:53:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 57
maintainers: ["mwigge"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1195502003/33bc778a-ebc4-494a-b0e3-14ce5fee78da"
---

# Tumult

Tumult is a resilience intelligence platform, written in Rust. You test your
systems. Tumult keeps the evidence and tells you what it means.

## Install

```bash
curl -sSL https://raw.githubusercontent.com/mwigge/tumult/main/install.sh | sh
```

It builds the `tumult` CLI, starts test targets in Docker and runs a check.
It needs Git, Make, Docker and Rust 1.92.0 or newer.

## Try it

**Run one experiment**, from the `tumult` folder:

```bash
tumult run examples/redis-chaos.toon
```

**See the whole platform** with demo data at <http://localhost:14318/>:

```bash
cp .env.example .env   # set the three KRONIKA_* values
docker compose -f docker/docker-compose.kronika.yml up -d --build
```

**Learn chaos testing in your browser** at <http://localhost:8089>:

```bash
cd chaos-lab && docker compose up -d --build --wait
```

## How it works

The daemon `tumultd` keeps [chaos, load, performance and disaster recovery
(DR) tests](https://tumult.rs/concepts/kinds-of-testing.html), drills by hand
and telemetry in one DuckDB [lake](https://tumult.rs/operate/lake.html). The
web UI Krönika, a CI gate and PDF reports show what it means.

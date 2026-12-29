---
repo: "eenchev/prometheus-universal-exporter"
name: "prometheus-universal-exporter"
description: "Turn almost any source into Prometheus metrics with YAML rules: HTTP, gRPC, SQL, files, SNMP, Kubernetes and 30+ more request types, decoded and shaped with jq or Python. Targets discovered from DNS, files, HTTP, Kubernetes and more. Helm chart, target allocator and OTLP export included."
readmeQualityOk: true
url: "https://github.com/eenchev/prometheus-universal-exporter"
language: "Go"
languages: ["Go"]
languagePcts: [95]
topics: ["exporter", "http", "json", "otlp", "prometheus", "python", "yaml", "graphite", "grpc", "ftp"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-09-18T07:55:22Z"
lastCommitAt: "2026-12-29T23:03:32Z"
lastReleaseAt: "2026-10-24T06:48:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 67
maintainers: ["eenchev", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/872edac423dc360d13697687f8f74a042536f3638eb7937421fc33078b110d49/eenchev/prometheus-universal-exporter"
---

A **collector** describes how to query a source, parse the answer and turn it into metrics. It's all configuration: a new metric needs no code, no rebuild and no redeploy.

List **static targets** in the configuration, with optional OTLP export, or let Prometheus scrape targets on demand through HTTP probes.

For many targets, run several **exporters** with the **Target Allocator**. It spreads the targets across them and reassigns them when an exporter goes down. It can run as several replicas too, so there is no single point of failure.

**What it can read** (opt-in types are added [at build time](https://github.com/eenchev/prometheus-universal-exporter/blob/HEAD/docs/CONFIGURATION.md#choosing-request-types-at-build-time)):

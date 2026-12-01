---
repo: "influxdata/influxdb-comparisons"
name: "influxdb-comparisons"
description: "Code for comparison write ups of InfluxDB and other solutions"
readmeQualityOk: true
url: "https://github.com/influxdata/influxdb-comparisons"
language: "Go"
languages: ["Go"]
languagePcts: [100]
stars: 313
forks: 109
openIssues: 22
closedIssues: 15
watchers: 50
contributors: 28
recentReleases: 0
createdAt: "2016-03-25T20:27:10Z"
lastCommitAt: "2026-12-01T21:47:44Z"
status: "thriving"
tags: ["needs_contributors", "legacy_hero"]
healthScore: 69
undervaluedScore: 25
maintainers: ["jdstrand", "dependabot[bot]", "jdstrand-dontuse"]
openGraphImageUrl: "https://opengraph.githubassets.com/3f452bfc322bf90a00a4d9e215146a1167d0fecb1aaf956e8871f9621c2c00ed/influxdata/influxdb-comparisons"
---

# influxdb-comparisons
This repo contains code for benchmarking InfluxDB against other databases and time series solutions. You can access the [detailed technical writeups for each here](https://influxdata.com/technical-papers/).

Current databases supported:

+ InfluxDB
+ Elasticsearch ([announcement blog here](https://influxdata.com/blog/influxdb-markedly-elasticsearch-in-time-series-data-metrics-benchmark/))
+ Cassandra ([InfluxDB Tops Cassandra in Time-Series Data & Metrics Benchmark](https://www.influxdata.com/influxdb-vs-cassandra-benchmark-time-series-metrics/))
+ MongoDB ([InfluxDB is 27x Faster vs MongoDB for Time-Series Workloads](https://www.influxdata.com/influxdb-is-27x-faster-vs-mongodb-for-time-series-workloads/))
+ OpenTSDB
+ TimescaleDB
+ Graphite
+ Splunk

## Testing Methodology

In an attempt to make our performance comparison both realistic and relatable, we decided to build our benchmark suite according to real-world use cases. Micro-benchmarks are useful for database engineers, but using realistic data helps us better understand how our software performs under practical workloads.

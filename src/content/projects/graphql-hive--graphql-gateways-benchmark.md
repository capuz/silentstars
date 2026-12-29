---
repo: "graphql-hive/graphql-gateways-benchmark"
name: "graphql-gateways-benchmark"
description: "Performance benchmark for GraphQL gateways. Focused on Federation execution."
readmeQualityOk: true
url: "https://github.com/graphql-hive/graphql-gateways-benchmark"
homepage: "http://the-guild.dev/graphql/hive/federation-gateway-performance"
language: "Rust"
languages: ["Rust", "JavaScript", "TypeScript"]
languagePcts: [34, 31, 24]
stars: 61
forks: 10
openIssues: 1
closedIssues: 22
watchers: 5
contributors: 12
recentReleases: 0
createdAt: "2023-04-18T11:39:31Z"
lastCommitAt: "2026-12-29T17:39:08Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 93
undervaluedScore: 47
maintainers: ["dependabot[bot]", "dotansimha", "kamilkisiela"]
openGraphImageUrl: "https://opengraph.githubassets.com/5ebecc2ccdecb07438beb9bbd5f68d38fc710dc0260e3fd17785750d87ad4cab/graphql-hive/graphql-gateways-benchmark"
---

# GraphQL Federation Gateways Benchmark

> 📊 **Live Results Available Here:**
> 👉 [the-guild.dev/graphql/hive/federation-gateway-performance](http://the-guild.dev/graphql/hive/federation-gateway-performance)

This project benchmarks GraphQL federation gateways, all with the same subgraphs, query and CPUs.

## Quick start

```bash
make doctor                       # can this machine run it, and will the results mean something?
make bench gateway=hive-router    # every scenario, about 30 minutes
```

`make bench` installs the gateway if needed, runs it the way the published results are made, and prints the results. Without `gateway` it runs all of them, which takes 4 to 6 hours. Options:

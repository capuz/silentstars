---
repo: "netboxlabs/orb-agent"
name: "orb-agent"
description: "Orb network observability agent, part of the NetBox ecosystem and developed by NetBox Labs"
readmeQualityOk: true
url: "https://github.com/netboxlabs/orb-agent"
homepage: "https://netboxlabs.com"
language: "Go"
languages: ["Go", "Python"]
languagePcts: [75, 25]
topics: ["network", "observability", "diode", "discovery", "netbox", "network-observability", "orb"]
stars: 112
forks: 36
openIssues: 13
closedIssues: 162
watchers: 3
contributors: 31
recentReleases: 0
createdAt: "2024-10-07T15:46:36Z"
lastCommitAt: "2026-12-18T21:22:42Z"
lastReleaseAt: "2025-09-01T12:54:21Z"
status: "thriving"
tags: []
healthScore: 98
undervaluedScore: 50
maintainers: ["leoparente", "nbl-renovate[bot]", "samiura"]
openGraphImageUrl: "https://opengraph.githubassets.com/b39c30b00981d8a0467faab87db4df9349935f68bba708c2300c8bef3685e1e8/netboxlabs/orb-agent"
---

# Orb Agent - the NetBox Discovery agent
Orb agent is a component of the NetBox Discovery solution. It provides network discovery and observability capabilities and is developed by NetBox Labs.

## Project status
The Orb agent project is currently in the Public Preview stage. For details, please see [NetBox Labs Product and Feature Lifecycle](https://docs.netboxlabs.com/product_feature_lifecycle/). We actively welcome feedback to help us identify and prioritize bugs, features, and improvements.

## Getting Started
To get started with `orb-agent`, first pull the Docker image from [Docker Hub](https://hub.docker.com/r/netboxlabs/orb-agent):

```sh
docker pull netboxlabs/orb-agent:latest
```

## Orb Agent Configuration
The Orb agent requires a configuration file (`agent.yaml`). For a full reference of all supported keys see the [Agent Configuration File reference](https://github.com/netboxlabs/orb-agent/blob/HEAD/docs/configs/agent_yaml.md).

This file consists of three main sections: `config_manager`, `backends`, and `policies`.

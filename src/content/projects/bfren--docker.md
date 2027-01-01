---
repo: "bfren/docker"
name: "docker"
description: "Index of Docker images in the bfren ecosystem, plus shared skills and workflows."
readmeQualityOk: true
url: "https://github.com/bfren/docker"
homepage: "https://docs.bfren.dev/docker"
language: "Shell"
languages: ["Shell", "Nushell"]
languagePcts: [58, 26]
topics: ["docker-images", "docker"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2020-11-07T13:14:04Z"
lastCommitAt: "2027-01-01T11:42:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "funded"]
healthScore: 97
undervaluedScore: 83
maintainers: ["bfren", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/e1f28c9dabf55bbea4516af198f24930f8e9ef7ce5f86d8d39868156a23bdf01/bfren/docker"
fundingLinks: ["GITHUB:https://github.com/bfren", "PATREON:https://patreon.com/bfren"]
---

# Docker Ecosystem

## Contents

- [Getting Started](#getting-started)
- [Base Images](#base-images)
- [Applications](#applications)
- [Licence](#licence)
- [Copyright](#copyright)

## Getting Started

### Running an application

Choose it from [Applications](#applications) and follow the Quickstart in its README - each one has a `docker-compose.yml` you can copy.

Web applications are designed to run behind [Caddy Proxy](https://github.com/bfren/docker-caddy-proxy), which gets their HTTPS certificates. The [Send Quickstart](https://github.com/bfren/docker-send#quickstart) is a complete example: the proxy, an application and Redis in one compose file.

### Building your own image

Use one of the base images as your `FROM` line - each README has a Quickstart that builds a working image:

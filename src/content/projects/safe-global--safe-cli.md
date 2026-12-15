---
repo: "safe-global/safe-cli"
name: "safe-cli"
description: "Command line utility for Safe"
readmeQualityOk: true
url: "https://github.com/safe-global/safe-cli"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 283
forks: 120
openIssues: 9
closedIssues: 97
watchers: 14
contributors: 29
recentReleases: 0
createdAt: "2019-11-24T13:46:21Z"
lastCommitAt: "2026-12-15T15:05:18Z"
lastReleaseAt: "2023-03-17T16:36:25Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 90
undervaluedScore: 41
maintainers: ["dependabot[bot]", "Uxio0", "diegopazosrego"]
openGraphImageUrl: "https://opengraph.githubassets.com/0f7ee932633410de707549217adf34edde61db597ebaa303b35cea3f2b9cca3b/safe-global/safe-cli"
---

# Safe CLI

Safe CLI is a command-line utility for Safe contracts. You can use it to manage your Safe account from the command line.

It does not rely on Safe{Core} API and can also be used in networks where Safe services are unavailable. Learn more through the [documentation](https://docs.safe.global/advanced/cli-overview).

The package installs two commands:

- `safe-cli`: manage an existing Safe, in an [interactive prompt](#interactive-mode) or with [unattended commands](#unattended-mode).
- `safe-creator`: [deploy a new Safe](#safe-creator).

## Using Docker

**Prerequisite:** Install [Docker Desktop](https://www.docker.com/products/docker-desktop/).

Run the Safe CLI with an existing Safe:

```bash
docker run --rm -it ghcr.io/safe-global/safe-cli safe-cli <checksummed_safe_address> <ethereum_node_url>
```

Create a new Safe:

```bash
docker run --rm -it ghcr.io/safe-global/safe-cli safe-creator <ethereum_node_url> <deployer_private_key>
```

The Docker image does not include Ledger and Trezor support. To use a hardware wallet, [install Safe CLI with uv](#using-uv).

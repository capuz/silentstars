---
repo: "singnet/snet-daemon"
name: "snet-daemon"
description: "Service Daemon exposes an AI application as an API that is accessible through the SingularityNET Network. It handles all interaction with the blockchain for authorization and payment using AGI tokens and passes through API calls to the AI application."
readmeQualityOk: true
url: "https://github.com/singnet/snet-daemon"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["snet-platform"]
stars: 54
forks: 71
openIssues: 19
closedIssues: 247
watchers: 14
contributors: 53
recentReleases: 0
createdAt: "2018-06-19T17:28:37Z"
lastCommitAt: "2026-12-16T01:02:25Z"
lastReleaseAt: "2019-03-22T07:41:04Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 96
undervaluedScore: 60
maintainers: ["semyon-dev", "dependabot[bot]", "kiruxaspb"]
openGraphImageUrl: "https://opengraph.githubassets.com/4acb7a88e15947ca8219931941a5c8be8491418ec0dc7a8d60ca0d50fd96e30e/singnet/snet-daemon"
---

# SingularityNET Daemon

Users interested in deploying SingularityNET services should use this daemon

The daemon is the adapter with which an otherwise SingularityNET-unaware service implementation can be exposed to the
SingularityNET platform. It is designed to be deployed as a sidecar proxy alongside the service on a given host.
The daemon abstracts the blockchain components away from the clients.
The SNET Daemon interacts with the Multi Party Escrow to facilitate authorization and payment for services and acts as a
passthrough for making API calls to the service. The daemon is the endpoint a client will submit requests to, and they
are then passed to the service after validation by the daemon.

# Table of contents

1. [Install and use](#use)
2. [Configuration](#configuration)
    1. [Main properties](#main_properties)
    2. [Additional properties](#other_properties)
3. [Channel Claim and other commands](#commands)
4. [Build and development](#build)
5. [Contributing](#contributing)

## Install and use <a name="use"></a>

Precompiled binaries are published with each release,
download [from releases page](https://github.com/singnet/snet-daemon/releases) or use terminal:

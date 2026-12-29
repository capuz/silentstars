---
repo: "openbgpd/openbgpd-container"
name: "openbgpd-container"
description: "OCI image (compatible with e.g. Docker or Podman) for OpenBGPD"
readmeQualityOk: true
url: "https://github.com/openbgpd/openbgpd-container"
language: "Dockerfile"
languages: ["Dockerfile", "Shell"]
languagePcts: [59, 41]
topics: ["docker-image", "oci-image", "openbgpd", "podman-image"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2022-04-14T14:30:59Z"
lastCommitAt: "2026-12-29T22:52:29Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 75
undervaluedScore: 41
maintainers: ["robert-scheck"]
openGraphImageUrl: "https://opengraph.githubassets.com/c8aea38d12ad724c715f570c65292bb07c62fd1ef18a54dfb15ae965c1a59b8a/openbgpd/openbgpd-container"
---

# Container image for OpenBGPD

## About

Source files and build instructions for an [OCI](https://opencontainers.org/) image (compatible with e.g. Docker or Podman) for [OpenBGPD](https://www.openbgpd.org/). It's a free implementation of the Border Gateway Protocol (BGP), Version 4.

## Usage

The OCI image automatically starts OpenBGPD, if a valid configuration has been provided. Validated ROA Payloads (VRPs) from [rpki-client](https://www.rpki-client.org/) can be passed optionally, too. It may be started with Docker using:

```shell
docker run --name openbgpd \
           --volume /path/to/openbgpd/conf/bgpd.conf:/etc/bgpd/bgpd.conf \
           --volume /path/to/openbgpd/run:/run/bgpd \
           --volume /path/to/openbgpd/rpki-client:/var/lib/rpki-client \
           --detach openbgpd/openbgpd:latest
```

And it may be started with Podman using:

```shell
podman run --name openbgpd \
           --volume /path/to/openbgpd/conf/bgpd.conf:/etc/bgpd/bgpd.conf \
           --volume /path/to/openbgpd/run:/run/bgpd \
           --volume /path/to/openbgpd/rpki-client:/var/lib/rpki-client \
           --detach quay.io/openbgpd/openbgpd:latest
```

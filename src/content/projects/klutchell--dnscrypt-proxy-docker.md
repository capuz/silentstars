---
repo: "klutchell/dnscrypt-proxy-docker"
name: "dnscrypt-proxy-docker"
description: "dnscrypt-proxy multiarch docker image"
readmeQualityOk: true
url: "https://github.com/klutchell/dnscrypt-proxy-docker"
homepage: "https://dnscrypt.info"
language: "Dockerfile"
languages: ["Dockerfile", "Go"]
languagePcts: [60, 38]
topics: ["dnscrypt-proxy"]
stars: 167
forks: 22
openIssues: 5
closedIssues: 28
watchers: 4
contributors: 9
recentReleases: 0
createdAt: "2019-02-25T13:33:17Z"
lastCommitAt: "2026-12-12T21:30:09Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 97
undervaluedScore: 44
maintainers: ["klutchell-renovate[bot]", "klutchell"]
openGraphImageUrl: "https://opengraph.githubassets.com/3443dd4f15c2402cfdc16bf74868bd0f98dd2dfbb402cfd70a8b5013b4d908f6/klutchell/dnscrypt-proxy-docker"
---

# dnscrypt-proxy multiarch docker image

[dnscrypt-proxy](https://github.com/DNSCrypt/dnscrypt-proxy) is a flexible DNS
proxy, with support for encrypted DNS protocols.

## Architectures

The architectures supported by this image are:

- `linux/amd64`
- `linux/arm64`
- `linux/arm/v7`
- `linux/arm/v6`

Simply pulling `klutchell/dnscrypt-proxy` should retrieve the correct image for
your arch.

## Build

```bash
# enable docker buildkit and experimental mode
export DOCKER_BUILDKIT=1
export DOCKER_CLI_EXPERIMENTAL=enabled

# build local image for native platform
docker build . --tag klutchell/dnscrypt-proxy

# cross-build for another platform
docker build . --tag klutchell/dnscrypt-proxy --platform linux/arm/v7
```

## Test

```bash
# run DNS lookup on local image
docker run --rm -d --name dnscrypt klutchell/dnscrypt-proxy
docker run --rm -it --link dnscrypt uzyexe/drill -p 5053 dnscrypt.info @dnscrypt
docker stop dnscrypt
```

## Usage

Official project wiki: <https://github.com/DNSCrypt/dnscrypt-proxy/wiki>

---
repo: "mingalevme/screenshoter"
name: "screenshoter"
description: "Puppeteer as a Dockerized HTTP-service"
readmeQualityOk: true
url: "https://github.com/mingalevme/screenshoter"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [89]
stars: 77
forks: 15
openIssues: 0
closedIssues: 5
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2018-05-04T10:06:42Z"
lastCommitAt: "2026-12-22T12:56:29Z"
lastReleaseAt: "2022-01-31T12:56:31Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 93
undervaluedScore: 28
maintainers: ["mingalevme"]
openGraphImageUrl: "https://opengraph.githubassets.com/ff436a2d3d27a902e93e54d2e0719b9047bd21bcfa423f7325da5a6f71d8ac6a/mingalevme/screenshoter"
---

# screenshoter

[Google Puppeteer](https://github.com/GoogleChrome/puppeteer) as a Dockerized HTTP-service for making screenshots.

## installation

```
docker pull mingalevme/screenshoter
```

# Usage

### Basic usage

```shell
docker run -d --restart always -p 8080:8080 --name screenshoter mingalevme/screenshoter
```

### Setting Browser Launch Arguments

To pass any arguments to browser use `--browser`-prefix before the argument.

For example, to set **Proxy Server (--proxy-server)** you must provide `--browser--proxy-server=VALUE`-console-arg:

```shell
docker run -d --restart always -p 8080:8080 --name screenshoter mingalevme/screenshoter \
  --browser--proxy-server=socks5://example.com:1080
```

It will add `--proxy-server=socks5://example.com:1080` to browser launch args.

> **Note** "--" (double-dash) after `--browser`-prefix.

For a full list of **Chromium Command Line Switches**
visit https://peter.sh/experiments/chromium-command-line-switches/.

### Building an image

#### linux/amd64

```shell
docker build -t screenshoter .
docker run --rm -p 8080:8080 --name screenshoter screenshoter --metrics --metrics-collect-default
```

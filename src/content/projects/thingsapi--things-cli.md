---
repo: "thingsapi/things-cli"
name: "things-cli"
description: "A simple Python 3 CLI to read your Things app data."
readmeQualityOk: true
url: "https://github.com/thingsapi/things-cli"
language: "Python"
languages: ["Python"]
languagePcts: [95]
topics: ["python3", "things3", "things", "cli"]
stars: 245
forks: 22
openIssues: 0
closedIssues: 15
watchers: 4
contributors: 3
recentReleases: 0
createdAt: "2021-03-28T18:06:29Z"
lastCommitAt: "2026-12-28T14:31:09Z"
lastReleaseAt: "2021-11-26T03:11:03Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 100
undervaluedScore: 36
maintainers: ["AlexanderWillner"]
openGraphImageUrl: "https://opengraph.githubassets.com/fb5825d08e1bbbb23ff6f6618a3d0fb5d3a7ca04eaa4d16222b2c6fa62f2d23d/thingsapi/things-cli"
---

# Things Python CLI

A simple Python 3 CLI to read your [Things app](https://culturedcode.com/things) data using the [things.py API](https://github.com/thingsapi/things.py/), and write to it through the official Things MCP server.

## Table of Contents

- [Install](#install)
- [Examples](#examples)
- [Writing](#writing)
- [Screenshots](#screenshots)

## Install

```sh
$ brew trust thingsapi/tap
$ brew install thingsapi/tap/things-cli
# or
$ uv tool install things-cli
# or
$ pip3 install things-cli
# or from a checkout
$ git clone https://github.com/thingsapi/things-cli && cd things-cli && uv sync
```

Run directly from the checkout without installing (needs [uv](https://docs.astral.sh/uv/)):

```sh
$ ./bin/things-cli today
```

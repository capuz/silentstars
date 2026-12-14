---
repo: "open-component-model/odg-core"
name: "odg-core"
description: "Core API of ODG (github.com/open-component-model/open-delivery-gear)"
readmeQualityOk: true
url: "https://github.com/open-component-model/odg-core"
homepage: "https://open-component-model.github.io/open-delivery-gear/"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["delivery", "ocm", "python", "toolkit", "compliance", "odg", "open-delivery-gear", "open-component-model"]
stars: 11
forks: 22
openIssues: 21
closedIssues: 38
watchers: 2
contributors: 23
recentReleases: 0
createdAt: "2024-04-03T18:35:53Z"
lastCommitAt: "2026-12-14T09:58:30Z"
lastReleaseAt: "2024-04-14T16:58:29Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 92
undervaluedScore: 83
maintainers: ["odg-bot-renovate[bot]", "alexbass01", "8R0WNI3"]
openGraphImageUrl: "https://opengraph.githubassets.com/482f0b07f122edf5ec4de0c627e52b13ccbac33f02e67e225b274ca40c22b5de/open-component-model/odg-core"
---

# Open Delivery Gear - Core

This repository is the home of the core API and feature extensions for the [Open Delivery Gear](https://github.com/open-component-model/open-delivery-gear).

## Index

- [Technology](#technology)
- [Getting Started](#getting-started)
  - [Standalone](#standalone)
  - [Kubernetes in Docker](#kubernetes-in-docker)
- [Network Policies](#network-policies)
- [Documentation](#documentation)
- [Packages](#packages)

## Technology

The core API implements a Python HTTP web server, intended for deployment into a Kubernetes cluster. It features compliance-related automation for software built with the [Open Component Model](https://ocm.software/).

## Getting Started

There are multiple ways to run ODG-Core locally.

### Standalone

The ODG-Core Python HTTP web server can be started locally as a standalone application. It is loosely coupled to the database and Kubernetes-specific components, therefore this option is considered best if you intend to run web server-only features (e.g. adding new endpoints).

#### Dependencies and Setup

First, you need to prepare your local environment. Install `uv` (e.g. `brew install uv`), then run:

```shell
make setup
```

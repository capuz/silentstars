---
repo: "Teslemetry/python-tesla-fleet-api"
name: "python-tesla-fleet-api"
description: "Python library for Tesla Fleet API and Tesla Command Protocol, including Bluetooth (BLE). Also includes interfaces for Teslemetry and Tessie."
readmeQualityOk: true
url: "https://github.com/Teslemetry/python-tesla-fleet-api"
homepage: "https://teslemetry.com/docs"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["tesla", "tesla-api", "tesla-fleet-api", "teslamotors", "teslemetry", "library"]
stars: 58
forks: 20
openIssues: 0
closedIssues: 17
watchers: 2
contributors: 17
recentReleases: 0
createdAt: "2024-01-01T08:56:21Z"
lastCommitAt: "2026-12-24T12:36:33Z"
lastReleaseAt: "2024-01-14T03:16:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 58
maintainers: ["Bre77", "DennisGarvey", "Rustam751"]
openGraphImageUrl: "https://opengraph.githubassets.com/94af0d4b485b823662b9556187d07b229e3be6a6941e74bbacd0f29470ee766f/Teslemetry/python-tesla-fleet-api"
---

# Tesla Fleet API

Tesla Fleet API is a Python library that provides an interface to interact with Tesla's Fleet API, including signed commands and encrypted local Bluetooth (BLE) communication. It also supports interactions with Teslemetry and Tessie services.

## Features

- Fleet API for vehicles
- Fleet API for energy sites
- Fleet API with signed vehicle commands
- Bluetooth for vehicles
- Routing and failover across backends for vehicles and energy sites (e.g. Bluetooth/local primary, cloud fallback)
- Teslemetry integration
- Tessie integration

## Installation

You can install the library using pip:

```bash
pip install tesla-fleet-api
```

## Usage

### Authentication

The `TeslaFleetOAuth` class provides methods that help with authenticating to the Tesla Fleet API. Here's a basic example:

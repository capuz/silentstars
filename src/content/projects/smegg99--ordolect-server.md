---
repo: "smegg99/Ordolect-Server"
name: "Ordolect-Server"
description: "Goptivum - Better and FOSS alternative to the Vulcan Optivum scheduling software"
readmeQualityOk: true
url: "https://github.com/smegg99/Ordolect-Server"
language: "Go"
languages: ["Go"]
languagePcts: [98]
topics: ["golang", "vuetify", "vulcan-optivum", "cp-sat", "cpp"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-10-01T19:19:06Z"
lastCommitAt: "2026-12-29T10:59:42Z"
lastReleaseAt: "2024-12-10T22:17:39Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 77
undervaluedScore: 64
maintainers: ["smegg99"]
openGraphImageUrl: "https://opengraph.githubassets.com/08f3e000b472d61dd168306e9b6a4746017481bc932b5314e913064487495949/smegg99/Ordolect-Server"
---

# Ordolect Server

The server for Ordolect Desktop. It manages a school's accounts and timetable
projects, imports Optivum and `.gpf` files, saves versions, and sends
timetables to Ordolect Solver nodes for solving.

Records are in PostgreSQL and plan files in an S3 bucket on SeaweedFS. Ory
Kratos holds the accounts and signs them in. Linux only. Formerly Goptivum.

## Prerequisites

- Go 1.27 and [just](https://github.com/casey/just)
- An Ordolect Solver checkout at `../Ordolect-Solver`; Ordolect Solver is a
  private repository (see [Known release blocker](#known-release-blocker))
- Docker with the Compose plugin, for the development services and the tests

## Build

```sh
just build
```

The binary is `bin/ordolect-server`.

## Development

```sh
just dev
```

`just dev` starts PostgreSQL, SeaweedFS and Kratos from `compose.yaml` (Compose
project `ordolect-dev`) and runs the server from source on `127.0.0.1:8833`.
The server reads `./config.yaml` and creates it with the defaults on the first
run. The development database URL, storage keys and escrow passphrase are in
the `justfile`; a value already in the environment wins.

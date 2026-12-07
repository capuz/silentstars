---
repo: "hiero-ledger/hiero-json-rpc-relay"
name: "hiero-json-rpc-relay"
description: "Implementation of Ethereum JSON-RPC APIs for Hedera"
readmeQualityOk: true
url: "https://github.com/hiero-ledger/hiero-json-rpc-relay"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [85]
topics: ["json-rpc-api", "rpc-api", "ws-api", "hacktoberfest"]
stars: 91
forks: 113
openIssues: 54
closedIssues: 2164
watchers: 11
contributors: 74
recentReleases: 0
createdAt: "2022-04-11T23:51:25Z"
lastCommitAt: "2026-12-07T11:29:54Z"
lastReleaseAt: "2022-07-13T16:30:50Z"
status: "thriving"
tags: ["hidden_gem", "community_hub", "fork_magnet"]
healthScore: 98
undervaluedScore: 56
maintainers: ["dependabot[bot]", "natanasow", "tgntr"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/480589660/541d7694-2488-4d9a-80ef-b1aa412d42c8"
discussionCount: 32
---

# Hedera JSON RPC Relay

## Overview

Implementation of an Ethereum JSON RPC APIs for Hedera Hashgraph. Utilises both Hedera Consensus Nodes and Mirror nodes
to support RPC queries as defined in
the [JSON RPC Specification](https://playground.open-rpc.org/?schemaUrl=https://raw.githubusercontent.com/hiero-ledger/hiero-json-rpc-relay/main/docs/openrpc.json&uiSchema%5BappBar%5D%5Bui:splitView%5D=false&uiSchema%5BappBar%5D%5Bui:input%5D=false&uiSchema%5BappBar%5D%5Bui:examplesDropdown%5D=false)

## Building

### Pre-requirements

You must have installed

- [node (version 24)](https://nodejs.org/en/about/)
- [npm](https://www.npmjs.com/)
- [Docker (if you want to use `docker compose up` to run the server)](https://docs.docker.com/engine/reference/commandline/docker/)

We also recommend installing the "prettier" plugin in IntelliJ.

### Quickstart

Clone the repository

```bash
git clone https://github.com/hiero-ledger/hiero-json-rpc-relay.git
cd hiero-json-rpc-relay
```

Configure required environment variables

```bash
cp .env.http.example .env
```

Open .env in your code editor and populate these vars

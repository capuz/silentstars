---
repo: "dutu/poloniex-api-node"
name: "poloniex-api-node"
description: "Poloniex API client for REST and WebSocket API"
readmeQualityOk: true
url: "https://github.com/dutu/poloniex-api-node"
homepage: "https://www.npmjs.com/package/poloniex-api-node"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["poloniex-api", "poloniex", "api", "promise", "node-wrapper", "rest-api", "rest", "websocket", "websocket-client", "websocket-api"]
stars: 141
forks: 57
openIssues: 0
closedIssues: 64
watchers: 11
contributors: 11
recentReleases: 0
createdAt: "2016-09-28T21:38:50Z"
lastCommitAt: "2026-12-18T15:10:35Z"
lastReleaseAt: "2023-09-03T09:21:40Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 98
undervaluedScore: 36
maintainers: ["dutu"]
openGraphImageUrl: "https://opengraph.githubassets.com/00887f9ce2a4377f84991f5705dbc2605ffc856f00d83129a6ad6dad7e421fb9/dutu/poloniex-api-node"
---

poloniex-api-node
=======

**poloniex-api-node** is a simple node.js wrapper for Poloniex REST and WebSocket API.

### Contents
* [Changelog](#changelog)
* [Install](#install)
* [Development](#development)
* [Usage](#usage)
	* [Constructor](#constructor)
	* [REST API](#rest-api)
	* [WebSocket API](#websocket-api)
* [Contributors](#contributors)
* [License](#license)

# Changelog

See detailed [GitHub Releases](https://github.com/dutu/poloniex-api-node/releases)

## Breaking changes in v4.0.0 (unreleased)

Version 4 ships as ES modules (ESM) only and drops official CommonJS support.
Existing default imports from `poloniex-api-node` continue to work.

Version 4 removes REST rate-limit management. See [Rate limits](#rate-limits) before migrating calls that queried request rates.

## Breaking changes introduced in version 3.0.0

Legacy Poloniex API is no longer supported.
Poloniex has announced that **the legacy API is slated to be decommissioned on Jan 31st, 2023**.
Module supporting the legacy API has been moved to [branch legacy_API](https://github.com/dutu/poloniex-api-node/tree/legacy_API), and it is not longer maintained. 

# Install

Requires Node.js 22.13.0 or later.

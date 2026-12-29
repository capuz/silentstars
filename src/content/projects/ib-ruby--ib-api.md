---
repo: "ib-ruby/ib-api"
name: "ib-api"
description: "Lightweight Ruby interface to Interactive Brokers' TWS API"
readmeQualityOk: true
url: "https://github.com/ib-ruby/ib-api"
homepage: "https://ib-ruby.github.io/ib-api/"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [100]
topics: ["tws-api"]
stars: 23
forks: 13
openIssues: 2
closedIssues: 8
watchers: 3
contributors: 8
recentReleases: 0
createdAt: "2020-09-02T07:57:01Z"
lastCommitAt: "2026-12-29T17:05:29Z"
lastReleaseAt: "2026-02-24T08:30:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 91
undervaluedScore: 61
maintainers: ["topofocus"]
openGraphImageUrl: "https://opengraph.githubassets.com/c1f521a54df416ff42d3544e472f0a81c4b4c820d8dff2e1619095ec8f6ae82b/ib-ruby/ib-api"
discussionCount: 6
---

# ib-api

Ruby interface to the Interactive Brokers API — TWS and IB Gateway.

> ## Version 1054.1 — the protobuf interface
>
> `ib-api` now exchanges **protobuf** messages with the IB server. The dash-separated
> text protocol and its buffer-parsing are gone. Everything above the socket — models,
> subscriptions, plugins — kept its shape; what changed is how a request is serialized
> and how an answer is decoded.
>
> The gem is published: `gem install ib-api`. Its documentation lives in
> [`docs/`](https://github.com/ib-ruby/ib-api/blob/HEAD/docs/index.md) and is rendered at
> [ib-ruby.github.io/ib-api](https://ib-ruby.github.io/ib-api/).

---

## Changelog

### 1054.1 — 2026-12-27

**Transport**

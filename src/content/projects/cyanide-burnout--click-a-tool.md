---
repo: "cyanide-burnout/Click-a-Tool"
name: "Click-a-Tool"
description: "A light ClickHouse client for Tarantool"
readmeQualityOk: true
url: "https://github.com/cyanide-burnout/Click-a-Tool"
language: "Lua"
languages: ["Lua"]
languagePcts: [93]
topics: ["clickhouse", "tarantool", "tarantoollibrary", "clickhouse-client"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2022-01-20T13:05:33Z"
lastCommitAt: "2026-11-29T12:24:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 63
undervaluedScore: 47
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/c19e293573b9d81341a6827b11721b9a1e8b738e7e7063ba1cab8043010af214/cyanide-burnout/Click-a-Tool"
---

# Click-a-Tool

A light ClickHouse client for Tarantool

Artem Prilutskiy, 2022-2026

Click-a-Tool is one Lua module, `ClickHouse`, that sends queries and data from Tarantool to ClickHouse over the [HTTP interface](https://clickhouse.com/docs/en/interfaces/http/) of ClickHouse. It works in fibers: requests go through `http.client` of Tarantool and do not block the event loop. Queries and data are compressed with deflate. With Tarantool 3.9 a query can run in an application thread, so the compression and the request take no CPU of TX.

The typical task is a batch export: Tarantool accumulates records (calls, sessions, events), and a fiber sends them to ClickHouse every few seconds in one INSERT. Helper functions encode values in the strict forms that ClickHouse expects from MessagePack and RowBinary, the binary formats it takes without parsing text.

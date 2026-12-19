---
repo: "Deln0r/ygo"
name: "ygo"
description: "Officially listed, pure-Go port of the Yjs CRDT. V1/V2 updates byte for byte with yjs 13, checked both ways by 1000+ cross-language fixtures (exceptions in the README). yserve: a server for y-websocket and Hocuspocus clients, with SQLite. Offline-first Go client. Undo, snapshots, subdocuments, cursors. iOS/Android via gomobile. No CGO."
readmeQualityOk: true
url: "https://github.com/Deln0r/ygo"
homepage: "https://ygo.deln0r.com"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["android", "collaborative-editing", "crdt", "go", "golang", "gomobile", "hocuspocus", "ios", "local-first", "local-first-software"]
stars: 94
forks: 13
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2026-05-15T08:53:03Z"
lastCommitAt: "2026-12-19T09:05:15Z"
lastReleaseAt: "2026-06-17T07:49:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 34
maintainers: ["Deln0r"]
openGraphImageUrl: "https://opengraph.githubassets.com/6104ef6668d4b239cc35f8449718bb1eb5987ca26761ac37706e70ac97537c34/Deln0r/ygo"
discussionCount: 0
---

# Ygo

Ygo is [Yjs](https://github.com/yjs/yjs) for Go: the same shared types, the same update bytes and the same sync protocols, in pure Go, with no CGO and no Node. Go programs and JavaScript editors built on Yjs edit one document together.

- **Run a sync server.** [yserve](https://github.com/Deln0r/ygo/blob/HEAD/docs/yserve.md) is one binary with SQLite storage and document versions. `y-websocket` clients and Hocuspocus providers connect to it. The same server [embeds in a Go program](https://github.com/Deln0r/ygo/blob/HEAD/docs/server.md) as an `http.Handler`.
- **Work with documents from Go.** Bots, agents and backends join a document through the [client](https://github.com/Deln0r/ygo/blob/HEAD/docs/client.md), which also works offline, or read and change the updates you already store.
- **Edit on mobile.** The [SDK](https://github.com/Deln0r/ygo/blob/HEAD/gomobile/README.md) for iOS and Android has the shared types, undo, cursors and background sync.

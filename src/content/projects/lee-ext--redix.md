---
repo: "lee-ext/redix"
name: "redix"
description: "Go client for Redis and Valkey with typed command builders and generic reply decoding."
readmeQualityOk: true
url: "https://github.com/lee-ext/redix"
language: "Go"
languages: ["Go"]
languagePcts: [100]
stars: 35
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 8
createdAt: "2026-12-07T09:19:10Z"
lastCommitAt: "2026-12-23T10:41:36Z"
lastReleaseAt: "2026-12-22T05:28:18Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 39
maintainers: ["lee-ext"]
openGraphImageUrl: "https://opengraph.githubassets.com/cfcde6833c97891cfd249a95f273bfd288dd646f1286dd1a891a2b985a730cbe/lee-ext/redix"
---

# redix

redix is a modern Go 1.27+ Redis and Valkey client with zero third-party dependencies. Built around a uniform, composable API style (`Cmd` / `Pipe` / `Tx` / `PubSub` / `Stream` / `Script` / `Iter` with generic decoders and `encoding/json/v2` codecs), it is designed to be straightforward and predictable for both humans and AI coding agents.

The `redix` package supports standalone and cluster connections with connection pooling, pipelining, transactions, Pub/Sub, Streams, and Lua script / Redis Function helpers.

## Quick start

Use Go 1.27.0 or later. Install redix in your Go module with the following command.

```sh
go get -u github.com/lee-ext/redix
```

```go
package main

import (
	"fmt"
	"log"

	"github.com/lee-ext/redix"
)

func main() {
	pool, err := redix.DialPool("127.0.0.1:6379")
	if err != nil {
		log.Print(err)
		return
	}
	defer pool.Close()

	name, present, err := redix.Cmd.Get("user:42:name").Exec(pool).Get[string]()
	if err != nil {
		log.Print(err)
		return
	}
	if present {
		fmt.Println(name)
	}
}
```

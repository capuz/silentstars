---
repo: "deepmarker/ocaml-fastws"
name: "ocaml-fastws"
description: "Fast websocket library for OCaml, based on angstrom/httpaf"
readmeQualityOk: true
url: "https://github.com/deepmarker/ocaml-fastws"
language: "OCaml"
languages: ["OCaml"]
languagePcts: [95]
stars: 31
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2019-02-07T19:10:45Z"
lastCommitAt: "2026-12-27T12:47:32Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 84
undervaluedScore: 53
maintainers: ["olinkl", "vbmithr"]
openGraphImageUrl: "https://opengraph.githubassets.com/18709dcaf2c0e302bd26bb20ce156237d4eb00451acf15bb866749630da35de4/deepmarker/ocaml-fastws"
---

# ocaml-fastws

A WebSocket library for OCaml ([RFC 6455]), client and server, for
[Async]. It carries DeepMarker's market-data feeds: long-lived connections to
crypto exchanges holding tens of thousands of streams each, where a
connection that looks alive but delivers nothing is the failure that matters.

- **Frames and pipes.** A connection is a pair of Async pipes. You supply a
  function from received frames to your message type and one from your
  message type to frames, so text, binary or already-parsed messages flow
  through the same interface. Fragmented messages are reassembled before they
  reach you.
- **Client.** `ws://` and `wss://` (TLS through [async-uri]), a connection
  timeout, subprotocols, extra handshake headers.
- **Server.** `Fastws_async.Server.accept` upgrades a connection you already
  hold. `Server.serve` runs a handler per connection on a TCP listener. The
  server answers malformed and wrong-version upgrades with 400 and 426, and
  never masks its frames.
- **permessage-deflate** ([RFC 7692]) on both sides, with every parameter of the
  RFC, and zlib streams reused across messages.

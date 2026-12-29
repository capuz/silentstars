---
repo: "omnibuf/omnibuf-go"
name: "omnibuf-go"
description: "Fast, self-describing binary wire format for Protocol Buffers and Go structs"
readmeQualityOk: true
url: "https://github.com/omnibuf/omnibuf-go"
homepage: "https://omnibuf.com"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["binary-format", "codec", "connectrpc", "go", "golang", "grpc", "omnibuf", "protobuf", "protoc-plugin", "protocol-buffers"]
stars: 8
forks: 0
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-11-07T18:56:36Z"
lastCommitAt: "2026-12-29T15:43:08Z"
lastReleaseAt: "2026-11-25T10:11:53Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 47
maintainers: ["sudorandom", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9fa2731807ce1762bac5e77cd7631ac1c24675c1a8a88ee042dbc486a0b062d9/omnibuf/omnibuf-go"
---

# omnibuf-go

Reference Go implementation of [OmniBuf Wire Specification v1](https://omnibuf.com/spec), including the `omnibuf` runtime, `omnibufproto` bridge, `protoc-gen-omnibuf-go` plugin, and the cross-language conformance runner. Full docs live at [omnibuf.com/go](https://omnibuf.com/go).

## Install

```bash
go get github.com/omnibuf/omnibuf-go
go get github.com/omnibuf/omnibuf-go/omnibufproto
go install github.com/omnibuf/omnibuf-go/cmd/protoc-gen-omnibuf-go@latest
```

## Quick usage

```go
package main

import (
	"fmt"

	"github.com/omnibuf/omnibuf-go"
)

type PeerEvent struct {
	ASN      uint32 `omnibuf:"1,name=asn"`
	RouterID string `omnibuf:"2,name=router_id"`
	Active   bool   `omnibuf:"3,name=active"`
}

func main() {
	in := &PeerEvent{ASN: 64512, RouterID: "edge-rtr-fra-01", Active: true}
	wire, err := omnibuf.MarshalOptions{SelfDescribing: true}.Marshal(in)
	if err != nil {
		panic(err)
	}

	var out PeerEvent
	if err := omnibuf.Unmarshal(wire, &out); err != nil {
		panic(err)
	}

	blind, _ := omnibuf.DecodeBlind(wire)
	fmt.Println(blind)
}
```

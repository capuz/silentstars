---
repo: "rstefan1/bimodal-multicast"
name: "bimodal-multicast"
description: "An implementation of the Bimodal Multicast Protocol written in GO"
readmeQualityOk: true
url: "https://github.com/rstefan1/bimodal-multicast"
language: "Go"
languages: ["Go"]
languagePcts: [97]
topics: ["gossip-protocol", "bimodal-multicast", "multicast", "broadcast", "gossip-protocol-library", "reliable-protocol"]
stars: 8
forks: 1
openIssues: 10
closedIssues: 63
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2019-02-07T16:30:08Z"
lastCommitAt: "2026-12-28T13:34:46Z"
lastReleaseAt: "2019-05-21T20:01:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 71
undervaluedScore: 53
maintainers: ["rstefan1"]
openGraphImageUrl: "https://opengraph.githubassets.com/04997811457feabb54d904cd01a286f6804acffa81aca886981f0e8e3b3261d9/rstefan1/bimodal-multicast"
---

# Bimodal Multicast: A Transport-Agnostic Gossip Library in Go

## Abstract

Disseminating information reliably to a large group of processes is a
fundamental problem in distributed computing. Protocols that offer strong
delivery guarantees tend to degrade as the group grows or as individual
participants slow down, whereas best-effort protocols scale well but offer no
means of recovering lost messages. Bimodal Multicast [[1]](#ref-1) addresses this
tension with a probabilistic approach, in which processes periodically exchange
summaries of their message histories and repair the differences they detect.

This repository presents a Go implementation of the gossip-based repair
(*anti-entropy*) phase of Bimodal Multicast. The library is independent of the
underlying transport, accepts arbitrary JSON-serialisable payloads, disseminates
membership changes through the same mechanism as application messages, and
notifies the application of synchronised messages through user-defined callbacks.

**Keywords:** bimodal multicast, gossip protocols, epidemic algorithms,
anti-entropy, reliable multicast, distributed systems, Go

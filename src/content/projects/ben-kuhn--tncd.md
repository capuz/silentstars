---
repo: "ben-kuhn/tncd"
name: "tncd"
description: "A userspace daemon for accessing KISS TNCs"
readmeQualityOk: true
url: "https://github.com/ben-kuhn/tncd"
language: "Go"
languages: ["Go"]
languagePcts: [86]
stars: 7
forks: 2
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-04-28T16:05:14Z"
lastCommitAt: "2026-12-22T20:25:00Z"
lastReleaseAt: "2026-05-18T23:40:37Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 96
undervaluedScore: 63
maintainers: ["ben-kuhn", "github-actions[bot]", "lweith"]
openGraphImageUrl: "https://opengraph.githubassets.com/34b6e2a4ccd03d8e516e072fcef4679b5967250163cd9ecb3a0892a9c8c0910d/ben-kuhn/tncd"
---

# tncd — AGWPE-to-KISS Bridge

> **tncd** is a single static binary with AX.25 v2.2 (SABME/modulo-128, XID,
> SREJ), native Bluetooth SPP, and **cross-platform builds**: Linux,
> **Windows** (with a self-installer GUI and a native Windows service), macOS,
> and FreeBSD. It is what the public `apt.tncd.dev` / `rpm.tncd.dev`
> repositories serve.

A userspace bridge that lets AGWPE-compatible applications (PAT/Winlink, Paracon,
Xastir) communicate with KISS TNCs, including full AX.25 connected-mode support.
Tested over the air. Developed because Linux kernel 7.1 removed native AX.25
kernel support, breaking applications that previously relied on `AF_AX25`
sockets.

Bluetooth TNCs are first-class citizens and handled directly by tncd.  The old-
fashoned workflow of running rfcomm, then kissattach, then starting your software
was messy and prone to error (for me, forgetting various steps and which had to be
elevated).  tncd just handles a paired and trusted Bluetooth TNC directly.  No
rfcomm required.

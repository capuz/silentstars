---
repo: "jkroepke/tabernetes"
name: "tabernetes"
description: "Kubernetes in Webassembly."
readmeQualityOk: true
url: "https://github.com/jkroepke/tabernetes"
homepage: "https://jkroepke.de/tabernetes"
language: "Go"
languages: ["Go", "JavaScript"]
languagePcts: [38, 37]
topics: ["golang", "kubernetes", "web", "webassembly"]
stars: 10
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-11T17:16:28Z"
lastCommitAt: "2026-12-26T20:13:45Z"
lastReleaseAt: "2026-11-12T22:35:12Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 78
undervaluedScore: 48
maintainers: ["jkroepke", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2bab204f328d2c288594c728fe356c4e9443288f20ea9494e7dc996d07cac357/jkroepke/tabernetes"
fundingLinks: ["GITHUB:https://github.com/jkroepke"]
---

# Tabernetes

A real Kubernetes control plane in a browser tab. kube-apiserver,
kube-controller-manager, kube-scheduler and kubectl are compiled with
`GOOS=js GOARCH=wasm` into a single binary. The page at
[jkroepke.de/tabernetes](https://jkroepke.de/tabernetes/) boots it in a terminal.
Every tab is a node, and pods run unmodified `linux/arm64` images from Docker
Hub on a Linux kernel that is compiled to WebAssembly. A real node can join
with Docker. The node talks to the browser over WebRTC.

Tabernetes started as a part of [my blog](https://github.com/jkroepke/blog)
(the history up to `jkroepke/blog#154` comes from there). This repository
builds it and publishes every version as a GitHub release; the blog downloads
a pinned release when it builds.

New to it? Type `tour` in the terminal: it walks through the cluster step by
step (nodes, a Deployment from Docker Hub, a Service with cluster DNS,
`kubectl exec` and `logs`, self-healing). Each step puts a plain `kubectl`
command on the prompt, and Enter runs it. At the end it offers to join a
real node with Docker.

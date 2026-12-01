---
repo: "armadakv/armada"
name: "armada"
description: "Armada is a distributed key-value store. It is Kubernetes friendly with emphasis on high read throughput and low operational cost."
readmeQualityOk: true
url: "https://github.com/armadakv/armada"
homepage: "https://armadakv.io"
language: "Go"
languages: ["Go"]
languagePcts: [100]
stars: 5
forks: 1
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 15
recentReleases: 6
createdAt: "2024-07-19T16:13:55Z"
lastCommitAt: "2026-12-01T12:00:14Z"
lastReleaseAt: "2026-11-27T17:39:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 97
maintainers: ["coufalja", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d1d334fc7db8e7b6e7842d5624c32e762eabc523901fc36c50c6d325a4f947bf/armadakv/armada"
discussionCount: 0
---

# Armada

**Armada** is a distributed ETCD inspired key-value store. Armada is designed to operate either as a standalone node,
standalone cluster or in Leader - Follower mode suited for distributing data in distant locations. e.g. in different
cloud regions.
While Armada maintains many of ETCD features there are some notable differences:

* Armada is designed to store much larger (tens of GB) datasets and also provide iterator-like API to query large
  datasets.
* Armada prioritize speed and performance over some more advanced ETCD features like Leases.
* Armada provides an ETCD-style Watch API whose revisions are the same on every cluster, so a watch can resume on
  any node, including one in a follower cluster.
* Armada support multiple separate keyspaces called tables which operate individually.

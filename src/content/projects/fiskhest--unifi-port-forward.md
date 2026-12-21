---
repo: "fiskhest/unifi-port-forward"
name: "unifi-port-forward"
description: "Manage Unifi Port Forward Rules with Kubernetes"
readmeQualityOk: true
url: "https://github.com/fiskhest/unifi-port-forward"
language: "Go"
languages: ["Go"]
languagePcts: [100]
stars: 6
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-02-03T07:02:43Z"
lastCommitAt: "2026-12-21T14:41:02Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 73
undervaluedScore: 47
maintainers: ["fiskhest", "loganintech"]
openGraphImageUrl: "https://opengraph.githubassets.com/d343b3e335401866fac2c8bfbf5292062c75a33f06f871822024b5d067cd6130/fiskhest/unifi-port-forward"
---

# unifi-port-forward

Rumour says that the Unifi Cloud Gateway Max finally supports BGP.
A wiser man than I once quipped that automating ones router would be a fools errand. I wholeheartedly agree, but it does not change the fact that I also am a fool. And proud inventor of footguns everywhere.

Kubernetes controllers are fun. This controller will look for any `Gateway`, `LoadBalancer` or `NodePort` objects annotated with `unifi-port-forward.fiskhe.st/mapping`. A mapping is one or more `key:value` pairs (comma-separated) of the externally facing port mapped to the service that the port forward should forward the traffic to. The external side may be a single port, an inclusive range (`27015-27020:game`), or a list.

A `LoadBalancer` service forwards to its ingress IP; a `NodePort` service forwards to a node address and the allocated nodePort. `ClusterIP` is not supported, since a cluster IP is not routable from the router. See [examples/README.md](https://github.com/fiskhest/unifi-port-forward/blob/HEAD/examples/README.md#service-types) for how the node is chosen and how to pin it.

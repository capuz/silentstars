---
repo: "indyjonesnl/kubernetes-rs"
name: "kubernetes-rs"
description: "kubernetes, reimplemented in Rust"
readmeQualityOk: true
url: "https://github.com/indyjonesnl/kubernetes-rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
stars: 7
forks: 0
openIssues: 464
closedIssues: 1934
watchers: 0
contributors: 9
recentReleases: 0
createdAt: "2026-05-13T18:41:41Z"
lastCommitAt: "2026-12-23T10:26:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 55
maintainers: ["indyjonesnl"]
openGraphImageUrl: "https://opengraph.githubassets.com/57c8323ff80ca98ef66d24955d5097fc606a2b0696f1005d758cf8195c5028dc/indyjonesnl/kubernetes-rs"
---

# kubernetes-rs

> **Disclaimer:** kubernetes-rs is an independent open-source project. It is not affiliated with, endorsed by, or sponsored by the Kubernetes project, the Linux Foundation, or the CNCF. Kubernetes is a trademark of The Linux Foundation; the name kubernetes-rs only describes the goal of implementing Kubernetes in Rust.
>
> kubernetes-rs derives from [calfonso/rusternetes](https://github.com/calfonso/rusternetes) (Apache-2.0).

## Project status

kubernetes-rs targets Kubernetes 1.35 parity: every API-server, scheduler, controller-manager, kubelet, kube-proxy and kubectl behaviour that upstream Go Kubernetes has, except cloud providers (only `--cloud-provider=external` is supported). Each behaviour is ported from the upstream source, not re-derived, and checked against the Go implementation with differential oracles and the conformance suites shown above. Today the whole control plane and the node components run together, either as separate services or as one all-in-one binary on embedded SQLite, with containerd as the CRI runtime and CNI, CSI and CRI as hard contracts.

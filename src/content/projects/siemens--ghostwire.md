---
repo: "siemens/ghostwire"
name: "ghostwire"
description: "[Edgeshark] Virtual communication discovery in container hosts"
readmeQualityOk: true
url: "https://github.com/siemens/ghostwire"
homepage: "https://ghostwire.siemens.io/"
language: "TypeScript"
languages: ["TypeScript", "Go"]
languagePcts: [45, 36]
topics: ["capture", "container", "containerd", "cri-o", "docker", "edgeshark", "wireshark"]
stars: 42
forks: 4
openIssues: 12
closedIssues: 25
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2023-06-21T15:07:47Z"
lastCommitAt: "2026-12-10T18:48:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 55
maintainers: ["thediveo"]
openGraphImageUrl: "https://opengraph.githubassets.com/cbf55fe22e92e87ccbfb4be4dd08cb893f434396b731431d073bacc65da8f4b9/siemens/ghostwire"
---

# Ghostwire Virtual Communication Discovery

**G(h)ostwire** discovers the virtual (or not) network configuration inside
_Linux_ hosts – and can be deployed as a REST service or consumed as a Go
module. It comes with its unique container engine discovery that auto-discovers
multiple container engines in hosts, including engines _inside containers_.
Ghostwire not only understands containers, but also Composer projects and
Kubernetes pods.

Currently supported container engines are:
- [containerd](https://containerd.io), 
- [Docker](https://docker.com),
- [CRI-O](https://cri-o.io),
- [podman](https://podman.io) – when set up to be socket-activated by `systemd`
  (see also [podman Quick Start: Starting the service with
  systemd](https://github.com/containers/podman/blob/main/pkg/bindings/README.md#quick-start)).
  Please note that we only support the Docker-compatible API, but not the
  podman-proprietary workload features, such as podman pods.

Ghostwire is also Kubernetes-aware and even understands that KinD simulates
Kubernetes nodes in Docker containers.

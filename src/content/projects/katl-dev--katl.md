---
repo: "katl-dev/katl"
name: "katl"
description: "KatlOS: an installable, upgradeable, systemd-native Kubernetes node OS."
readmeQualityOk: true
url: "https://github.com/katl-dev/katl"
language: "Go"
languages: ["Go"]
languagePcts: [98]
topics: ["bare-metal", "immutable-os", "kubeadm", "kubernetes", "kubernetes-node", "linux", "operating-system", "systemd", "systemd-sysext", "katlos"]
stars: 21
forks: 0
openIssues: 506
closedIssues: 596
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-05-31T12:50:08Z"
lastCommitAt: "2027-01-02T09:58:18Z"
lastReleaseAt: "2027-01-02T04:56:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 91
undervaluedScore: 47
maintainers: ["zariel", "katl-bot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/de22c6fad71b9997177ef59001a3c24e21ba0838938a3e4ee14e2a595271648c/katl-dev/katl"
---

---

KatlOS is a Linux operating system for Kubernetes nodes in a home lab. Use
`katlctl` to install, configure, and update your nodes from your workstation.

KatlOS keeps the operating system and its configuration together as a bootable
[generation](https://github.com/katl-dev/katl/blob/HEAD/docs/concepts/generations.md). If a host update fails
[boot health](https://github.com/katl-dev/katl/blob/HEAD/docs/concepts/generations.md#boot-health-and-fallback), the node
can return to the previous healthy generation. Use the same `cluster.yaml` to
install the nodes and set up Kubernetes. You manage the cluster network,
backups, and applications.

KatlOS supports x86-64 machines with UEFI on a trusted network.
[Check whether KatlOS fits your lab](https://github.com/katl-dev/katl/blob/HEAD/docs/support.md).

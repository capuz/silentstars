---
repo: "zyvorai/zyvor-kairon"
name: "zyvor-kairon"
description: "Kubernetes-native VM orchestration without KubeVirt or libvirt. Kubernetes declares. Kairon orchestrates. FluxVM executes."
readmeQualityOk: true
url: "https://github.com/zyvorai/zyvor-kairon"
homepage: "https://zyvorai.github.io/zyvor-kairon/"
language: "Go"
languages: ["Go"]
languagePcts: [80]
topics: ["apache2", "golang", "kubernetesubernetes", "kvm", "qemu", "virtualization", "fluxvm", "kubeadm", "kubectl", "kubeflow"]
stars: 22
forks: 2
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 6
recentReleases: 6
createdAt: "2026-09-11T00:54:08Z"
lastCommitAt: "2026-12-25T10:59:14Z"
lastReleaseAt: "2026-12-24T19:12:51Z"
status: "thriving"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 80
undervaluedScore: 41
maintainers: ["ssahani", "zyvorbot1", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1365130421/d4c3fedd-9791-41a0-bb09-1620ad13cf60"
fundingLinks: ["CUSTOM:https://rzp.io/rzp/utwdYh3"]
---

[Quickstart](#quickstart) &nbsp;·&nbsp; [Guide](https://github.com/zyvorai/zyvor-kairon/blob/HEAD/docs/GUIDE.md) &nbsp;·&nbsp; [Features](#features) &nbsp;·&nbsp; [Maturity](#maturity) &nbsp;·&nbsp; [Website](https://zyvorai.github.io/zyvor-kairon/)

Kairon runs real virtual machines on KVM and lets Kubernetes decide where they go. A `Machine` is desired state in the Kubernetes API, `kairon-controller` places it, and `kairon-node` on each host runs it through [FluxVM](https://github.com/zyvorai/zyvor-fluxvm). There is no `virt-launcher` pod per VM and no libvirt in the hot path. The tour uses a local sample-data stack, not a production cluster.

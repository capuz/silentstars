---
repo: "zyvorai/zyvor-zorvia"
name: "zyvor-zorvia"
description: "Zorvia is how you create, operate, and govern Kubernetes VMs end to end — CLI, interactive TUI, and a signed-in web console on one API. Templates and profiles to ship, hotplug and live migrate to run, console/VNC/SSH to reach the guest, RBAC and quotas to stay safe, audit export to prove who did what."
readmeQualityOk: true
url: "https://github.com/zyvorai/zyvor-zorvia"
homepage: "https://zyvorai.github.io/zyvor-zorvia/"
language: "Rust"
languages: ["Rust"]
languagePcts: [77]
topics: ["kubeadm", "kubectl", "kubernetes", "kubernetes-controller", "kubernetes-operator", "kubevirt", "virtual-machine", "virtualization"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 5
recentReleases: 2
createdAt: "2026-09-09T03:51:53Z"
lastCommitAt: "2026-12-25T11:00:06Z"
lastReleaseAt: "2026-12-11T20:51:30Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 90
undervaluedScore: 54
maintainers: ["ssahani", "dependabot[bot]", "zyvorbot1"]
openGraphImageUrl: "https://opengraph.githubassets.com/b34c9d433280ffec0c3a8a1f5ddd66dc9dc90b27a99db12a21b72f0f51868785/zyvorai/zyvor-zorvia"
fundingLinks: ["CUSTOM:https://rzp.io/rzp/utwdYh3"]
discussionCount: 1
---

[Quickstart](#quickstart) &nbsp;·&nbsp; [Documentation](https://github.com/zyvorai/zyvor-zorvia/blob/HEAD/docs/README.md) &nbsp;·&nbsp; [Overview](https://github.com/zyvorai/zyvor-zorvia/blob/HEAD/docs/OVERVIEW.md) &nbsp;·&nbsp; [Website](https://zyvorai.github.io/zyvor-zorvia/)

KubeVirt gives you `VirtualMachine` objects. Zorvia gives you the platform around them: templates, day-2 operations, authenticated access to the guest, RBAC, quotas and an audit trail, on the live cluster objects (a few CLI groups are still [model only](#maturity)). The screenshot uses demo data against the console's mock API.

## Quickstart

Needs Rust 1.89+, a kubeconfig, `openssl`, `kubectl`, Helm and a cluster with **KubeVirt** (CDI optional).

```bash
git clone https://github.com/zyvorai/zyvor-zorvia.git && cd zyvor-zorvia
./scripts/create-auth-secret.sh                       # prints the admin password
helm upgrade --install zorvia charts/zorvia -n zorvia-system --create-namespace \
  -f charts/zorvia/values-lab.yaml --set auth.existingSecret=zorvia-auth \
  --set image.repository=ghcr.io/zyvorai/zorvia --set image.tag=0.9.0 --set image.pullPolicy=IfNotPresent
```

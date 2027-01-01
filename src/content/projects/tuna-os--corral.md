---
repo: "tuna-os/corral"
name: "corral"
description: "🤠 Herd your VMs into your tailnet — QEMU + KubeVirt VM manager with a Proxmox-style web UI"
readmeQualityOk: true
url: "https://github.com/tuna-os/corral"
language: "Go"
languages: ["Go"]
languagePcts: [70]
stars: 16
forks: 4
openIssues: 12
closedIssues: 335
watchers: 1
contributors: 11
recentReleases: 10
createdAt: "2026-06-10T18:27:50Z"
lastCommitAt: "2027-01-01T11:07:23Z"
lastReleaseAt: "2027-01-01T11:41:13Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 58
maintainers: ["tuna-reef-hive[bot]", "hanthor", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/850ebbce614cb146094537368161fb2887d32498cb5ad6a8807a117296b84de4/tuna-os/corral"
---

# 🤠 Corral

**Herd your VMs — and containers — into your tailnet.**

Your VMs have escaped. Quick ones sit on your laptop, and big ones sit on the
Kubernetes cluster in the closet. There is an Incus server that's too useful to
replace, and a libvirt host that answers over SSH. There is also a Proxmox node
that you still mean to retire one day. Five sets of tooling, five networking
stories, and none of it reachable from the couch.

Corral fixes that. One command works on every backend: local QEMU/KVM,
KubeVirt, Incus, libvirt, Proxmox VE, or a federated Corral peer. And every VM
lands inside the one network that all your devices already share — your
Tailscale tailnet.

```bash
corral create web --kubevirt --container-disk quay.io/containerdisks/fedora:42
corral ssh web        # from this machine, your laptop, or your phone's terminal
```

VMs are cattle. Don't treat each one like a networking project.

*↑ that's `corral web --demo` — try the whole dashboard yourself in 30 seconds, no cluster needed.*

## Contribute compute — no code needed

**[Donate time with your AI CLI](https://hub.tunaos.org/#contribute).**

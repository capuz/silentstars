---
repo: "zyvorai/zyvor-netevd"
name: "zyvor-netevd"
description: "A high-performance network event daemon written in Rust that configures network interfaces and executes scripts on network events from systemd-networkd, NetworkManager DBus signals, or when dhclient gains a lease."
readmeQualityOk: true
url: "https://github.com/zyvorai/zyvor-netevd"
homepage: "https://zyvorai.github.io/zyvor-netevd/"
language: "Rust"
languages: ["Rust"]
languagePcts: [83]
topics: ["daemon", "dbus", "dhclient", "linux", "netlink", "network-automation", "networking", "networkmanager", "routing", "rust"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 6
recentReleases: 1
createdAt: "2026-01-20T13:47:25Z"
lastCommitAt: "2026-12-25T10:59:30Z"
lastReleaseAt: "2026-12-07T10:41:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 84
undervaluedScore: 45
maintainers: ["ssahani"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1138296390/7cbd4f7e-4f3c-4962-b3d0-7d998476b199"
fundingLinks: ["CUSTOM:https://rzp.io/rzp/utwdYh3", "CUSTOM:https://zyvor.dev?utm_source=github&utm_medium=sponsor", "CUSTOM:https://zyvor.dev/contact?utm_source=github&utm_medium=sponsor"]
---

[Quickstart](#quickstart) &nbsp;·&nbsp; [User guide](https://github.com/zyvorai/zyvor-netevd/blob/HEAD/docs/user/README.md) &nbsp;·&nbsp; [eBPF](https://github.com/zyvorai/zyvor-netevd/blob/HEAD/docs/user/ebpf.md) &nbsp;·&nbsp; [Config example](https://github.com/zyvorai/zyvor-netevd/blob/HEAD/config/netevd.example.yaml)

A small Linux daemon that turns network events into drop-in hook scripts. netevd listens to netlink (and opt-in eBPF) across systemd-networkd, NetworkManager and dhclient, runs your `/etc/netevd/<event>.d/` scripts, fixes multi-homed return paths with automatic policy routing, and exposes a REST API and Prometheus metrics.

## Quickstart

Linux with systemd-networkd, NetworkManager or dhclient. Release tarball (amd64; arm64 is on the [releases page](https://github.com/zyvorai/zyvor-netevd/releases)):

```bash
curl -LO https://github.com/zyvorai/zyvor-netevd/releases/download/v0.4.1/netevd-0.4.1-linux-amd64.tar.gz
tar xzf netevd-*-linux-amd64.tar.gz && cd netevd-*-linux-amd64
sudo ./install.sh && sudo systemctl enable --now netevd
```

Add a hook:

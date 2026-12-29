---
repo: "ertug/kvm-sandbox"
name: "kvm-sandbox"
description: "Gives an AI agent (or any untrusted code) a hardened KVM virtual machine that can reach the internet but not your host, your LAN, or any other private address."
readmeQualityOk: true
url: "https://github.com/ertug/kvm-sandbox"
homepage: "https://karamatli.com/posts/network-isolated-kvm-sandbox-ai-agents/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["ai-agents", "firewall", "hardening", "kvm", "linux", "networking", "nftables", "nmap", "port-scanning", "python"]
stars: 13
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-07-21T00:12:33Z"
lastCommitAt: "2026-12-29T17:34:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 55
undervaluedScore: 14
maintainers: ["ertug"]
openGraphImageUrl: "https://opengraph.githubassets.com/0766f211ebde662e227b86f386700a26b829794b652b5ff8dd82fdec0cb41c99/ertug/kvm-sandbox"
---

# kvm-sandbox

kvm-sandbox is a small CLI for giving an AI agent (or any untrusted code) a
hardened KVM virtual machine that can reach the internet but not your host,
your LAN, or any other private address.

Sandboxes are persistent, per-project development VMs: you set one up
(optionally with your own provisioning script), then work in it over SSH and
manage it with any libvirt front end, such as
[virt-manager](https://virt-manager.org/) (GUI),
[Cockpit](https://cockpit-project.org/) (web UI), or `virsh` (CLI).

The [blog post](https://karamatli.com/posts/network-isolated-kvm-sandbox-ai-agents/)
has a complete configuration guide, plus context and discussion.

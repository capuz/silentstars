---
repo: "shakenfist/kerbside"
name: "kerbside"
description: "A SPICE VDI proxy with pluggable authentication"
readmeQualityOk: true
url: "https://github.com/shakenfist/kerbside"
homepage: "https://shakenfist.com/components/kerbside/"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [57, 20]
stars: 8
forks: 3
openIssues: 57
closedIssues: 180
watchers: 1
contributors: 4
recentReleases: 3
createdAt: "2024-03-29T01:23:50Z"
lastCommitAt: "2026-12-20T09:04:01Z"
lastReleaseAt: "2026-11-04T19:37:07Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 95
undervaluedScore: 88
maintainers: ["mikalstill", "shakenfist-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/5d505f9377d705d663005ac036a308b134e45f671eaae0e73bdc102fdd1f9b19/shakenfist/kerbside"
---

# Kerbside, a SPICE VDI proxy

Kerbside is a SPICE VDI protocol proxy: a pure-Python control plane (the REST
API and the daemon) that supervises a Rust SPICE proxy. It sits out the front
of your cloud and provides VDI access to VMs running inside the cluster,
determining what VM to proxy your traffic to based on the password you
provide when connecting. Unlike layer 4 proxies that pass through unparsed
traffic, Kerbside understands the SPICE protocol itself — the proxy
terminates TLS, drives the SPICE link handshake, and is an enforcing SPICE
application firewall, on by default.

Kerbside currently knows how to proxy console sessions for Shaken Fist,
OpenStack, oVirt, and Proxmox VE. It will mostly be of interest to
operators of those clouds who want to offer users rich native SPICE
desktops (high resolution, multi-monitor, USB passthrough, audio) instead
of HTML5-transcoded consoles.
OpenStack is probably the best documented integration at the moment because
there are patches to add deployment support for Kerbside to Kolla-Ansible in
the [kerbside-patches](https://github.com/shakenfist/kerbside-patches)
repository.

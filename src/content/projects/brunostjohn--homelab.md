---
repo: "brunostjohn/homelab"
name: "homelab"
description: "my personal space to mess around with stuff and run some workloads while annoying everyone that lives with me"
readmeQualityOk: true
url: "https://github.com/brunostjohn/homelab"
language: "YAML"
languages: ["YAML", "Svelte"]
languagePcts: [51, 35]
stars: 34
forks: 2
openIssues: 1
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2024-07-29T21:25:39Z"
lastCommitAt: "2026-12-22T20:22:41Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 46
maintainers: ["brunostjohn", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2c9348daed7952be0ce6ef27e316194f122a7b6805896d42f51bc49605762276/brunostjohn/homelab"
---

A declaratively configured, GitOps-driven Talos Kubernetes cluster and dual-Pi HA Liferaft stack — plus some other stuff I use to keep myself sane.

  

      3× Proxmox VE hosts (<code>s1</code>, <code>s2</code>, <code>s3</code>) - Talos control-plane VMs (<code>t1</code>–<code>t3</code>) &amp; TrueNAS storage VMs
      2× <a href="https://www.raspberrypi.com/products/raspberry-pi-5/">Raspberry Pi 5</a> (PoE) - Out-of-band HA Liferaft (Blocky DNS, Keepalived VIP, Tailscale router, Gatus, UPS watchdog, Cloudflare DDNS)

      Observability via kube-prometheus-stack, VictoriaLogs, Tetragon, Trivy Operator, and external Gatus + Healthchecks.io heartbeats.

      Dual Raspberry Pi 5s managed via <a href="https://komo.do/">Komodo</a> running Keepalived VRRP VIP, Blocky DNS, Tailscale subnet/exit router, Gatus, Cloudflare DDNS, and NUT/UPS graceful shutdown watchdog.

      Human docs: <a href="./docs/admin-guide.md">Admin Guide</a> · <a href="./docs/observability-grafana.md">Grafana &amp; Observability</a> · <a href="./docs/security-operations.md">Security Operations</a> · <a href="./docs/optimization-roadmap.md">Optimization Roadmap</a>

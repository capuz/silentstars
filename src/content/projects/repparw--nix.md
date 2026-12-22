---
repo: "repparw/nix"
name: "nix"
description: "Declarative NixOS fleet: workstation, Raspberry Pi, ARM VPS, deployments, monitoring, backups, and SSO."
readmeQualityOk: true
url: "https://github.com/repparw/nix"
language: "Nix"
languages: ["Nix", "Python"]
languagePcts: [60, 29]
topics: ["home-manager", "infrastructure-as-code", "monitoring", "nix", "nixos"]
stars: 5
forks: 0
openIssues: 3
closedIssues: 76
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2020-10-14T22:14:26Z"
lastCommitAt: "2026-12-22T20:10:22Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 98
undervaluedScore: 78
maintainers: ["repparw", "google-labs-stitch[bot]", "repparw-nix-automation[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f291cb6b2f3e7d35d0c47dab44dc22cb33786a2a8798ca6c465db78898678097/repparw/nix"
---

# NixOS infrastructure

Declarative configuration for a three-host Linux fleet spanning a workstation,
a Raspberry Pi home server, and an aarch64 VPS. The repository combines system
configuration, service deployment, monitoring, encrypted backups, and operational
documentation.

## What this demonstrates

- **Infrastructure as code:** NixOS flakes, Home Manager, reusable modules,
  and pull-based `system.autoUpgrade` with automatic rollback for reproducible
  host configuration and updates.
- **Service operations:** systemd services, systemd-nspawn containers, HTTPS
  ingress, and Cloudflare Access authentication.
- **Observability and recovery:** fleet monitoring in Grafana Cloud, documented
  alerting and troubleshooting, and encrypted offsite backups with Restic.
- **Security and maintenance:** secrets managed with `sops-nix`, distinct
  public and LAN ingress paths, and runbooks for updates, rollback, and recovery.

This is a personal, actively maintained environment rather than a commercial
hosting platform. The repository is public; operational secrets are not.

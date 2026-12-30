---
repo: "dianlight/srat"
name: "srat"
description: "SRAT (SambaNAS REST Administration Tool) is a new system designed to provide a simplified user interface for configuring SAMBA. It has been developed to work within Home Assistant."
readmeQualityOk: true
url: "https://github.com/dianlight/srat"
homepage: "https://deepwiki.com/dianlight/srat/"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [58, 37]
topics: ["addons", "app", "custom-component", "home-assistant", "homeassistant"]
stars: 11
forks: 5
openIssues: 12
closedIssues: 368
watchers: 1
contributors: 7
recentReleases: 7
createdAt: "2024-12-09T07:25:50Z"
lastCommitAt: "2026-12-29T21:01:30Z"
lastReleaseAt: "2026-12-20T20:51:46Z"
status: "thriving"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 99
undervaluedScore: 88
maintainers: ["renovate[bot]", "dianlight", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d2ad7c223eba0137dadaa089d0b7c92b5825bd76389e963ac0678675eeb92ffd/dianlight/srat"
fundingLinks: ["GITHUB:https://github.com/dianlight", "BUY_ME_A_COFFEE:https://buymeacoffee.com/ypKZ2I0"]
discussionCount: 15
postedAt: "2026-09-27T09:35:29.945Z"
---

# SRAT — SambaNAS Rest Administration Tool

  **Modern, friendly web UI + REST API to configure Samba on Home Assistant.**<br>
  Disks · Volumes · Mounts · Shares · Users · Health — in one place.

---

## ✨ Why SRAT

- **One screen for everything** — disks, volumes, mounts, shares, users, health.
- **No YAML** — legacy SambaNAS YAML config is being retired; SRAT is the new way.
- **REST API first** — automate everything, script your NAS.
- **Home Assistant native** — addon + HACS custom component, Supervisor autodiscovery.
- **Reliable by design** — WAL SQLite, bounded buffers, cancellation, health monitoring.
- **Open source (Apache 2.0)** — fork it, extend it, contribute.

## 📊 Project status

- **Stable:** `2026.10.1` — disks, partitionless volumes, mounts, Samba shares/users, dashboard, HA integration, SMART/health.
- **Beta** (enable `experimental_lab_mode`): HDIdle per-disk, smb.conf view, NFS for HA, SMB over QUIC, addon mDNS, share subfolders.
- **Alpha** (excluded from release builds): HA custom-component tools.

## 🚀 Install

or beta:

Repositories: [stable](https://github.com/dianlight/hassio-addons) · [beta](https://github.com/dianlight/hassio-addons-beta)

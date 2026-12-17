---
repo: "florianajir/pi-pcloud"
name: "pi-pcloud"
description: "Self-hosted personal cloud stack for Raspberry Pi — Traefik, SSO, VPN, DNS, Nextcloud, Immich, backups and monitoring, wired together with Docker Compose."
readmeQualityOk: true
url: "https://github.com/florianajir/pi-pcloud"
language: "Shell"
languages: ["Shell", "Python"]
languagePcts: [58, 32]
topics: ["docker-compose", "raspberry-pi", "headscale", "immich", "nextcloud", "pi-hole", "tailscale", "ddns-updater", "backrest", "lldap"]
stars: 6
forks: 1
openIssues: 3
closedIssues: 29
watchers: 0
contributors: 3
recentReleases: 2
createdAt: "2025-06-08T23:02:36Z"
lastCommitAt: "2026-12-17T11:28:36Z"
lastReleaseAt: "2026-12-02T01:15:22Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 86
maintainers: ["dependabot[bot]", "florianajir"]
openGraphImageUrl: "https://opengraph.githubassets.com/1c9d43e7674baebc52de781c2e42056d28f4d995d519e9b090fea133c79ad22d/florianajir/pi-pcloud"
---

**Your own private cloud, on a Raspberry Pi.**
Photos, files, documents, passwords, a family chat with its own assistant, VPN, ad-blocking DNS and backups — one command, no subscription, your data on your own hardware.

[Quick start](#quick-start) · [What you get](#what-you-get) · [The assistant](#a-family-assistant-in-your-chat) · [Documentation](https://github.com/florianajir/pi-pcloud/blob/HEAD/docs/README.md)

---

## Quick start

```bash
curl -fsSL https://raw.githubusercontent.com/florianajir/pi-pcloud/main/install.sh | sh
```

The installer checks prerequisites, clones the repo, asks only for what it cannot detect (domain, Cloudflare token, admin password), lets you pick which services to run, and deploys. Expect 5–10 minutes on a Pi 5.

Then open `https://lldap.<HOST_NAME>` to create your users, and `https://auth.<HOST_NAME>` to log in.

Prefer doing it by hand? See the [Installation guide](https://github.com/florianajir/pi-pcloud/blob/HEAD/docs/INSTALLATION.md).

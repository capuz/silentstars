---
repo: "bifrost0x/webssh"
name: "webssh"
description: "Self-hosted web SSH, SFTP and SMB client for homelabs: terminals, files and automation in one browser tab, with passkeys, OIDC, LDAP and zero telemetry."
readmeQualityOk: true
url: "https://github.com/bifrost0x/webssh"
homepage: "https://getwebssh.com"
language: "Go"
languages: ["Go", "JavaScript"]
languagePcts: [50, 40]
topics: ["docker", "homelab", "self-hosted", "sftp", "ssh", "terminal", "web-terminal", "webssh", "openid-connect", "passkeys"]
stars: 365
forks: 45
openIssues: 0
closedIssues: 69
watchers: 0
contributors: 6
recentReleases: 1
createdAt: "2026-01-24T10:38:45Z"
lastCommitAt: "2026-12-18T05:44:42Z"
lastReleaseAt: "2026-09-21T17:10:26Z"
status: "thriving"
tags: ["solo_builder", "funded", "community_hub"]
healthScore: 100
undervaluedScore: 37
maintainers: ["bifrost0x", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1141147343/8e00801c-3f14-43ab-86fd-21c6b1452641"
fundingLinks: ["GITHUB:https://github.com/bifrost0x", "BUY_ME_A_COFFEE:https://buymeacoffee.com/bifrost0x", "PATREON:https://patreon.com/bifrost0x"]
discussionCount: 34
---

For homelabs and small teams. Runs as one container or one service on your own hardware.

WebSSH keeps SSH terminals, SFTP, SMB and local server files, commands,
diagnostics and notes in one browser workspace, and runs commands on many hosts now or on a
schedule. Accounts, keys and settings stay on your instance; there is no hosted
control plane, no CDN at runtime and no telemetry.

## Quick Start

**Docker Compose** (Linux, `amd64` or `arm64`):

```bash
mkdir webssh && cd webssh
curl -O https://raw.githubusercontent.com/bifrost0x/webssh/main/docker-compose.yml
docker compose up -d
```

**Unraid:** search for **WebSSH** in Community Applications and select
**Install** ([guide](https://github.com/bifrost0x/webssh/wiki/Install-on-Unraid)).

**LXC, Incus or Proxmox without Docker:** run the release binary with the
supplied systemd unit
([guide](https://github.com/bifrost0x/webssh/wiki/Install-in-LXC-Incus-Proxmox)).

Then open `http://<ip-address>:5000` and create the first account; it becomes
the administrator.

---
repo: "CIAUB/C-Tunnel"
name: "C-Tunnel"
description: "High-performance Direct & Reverse Tunneling with 25+ Transport Methods."
readmeQualityOk: true
url: "https://github.com/CIAUB/C-Tunnel"
language: "Go"
languages: ["Go"]
languagePcts: [81]
topics: ["anti-censorship", "censorship-circumvention", "dpi-bypass", "golang", "gre", "ipsec", "iran", "kcp", "linux", "mikrotik"]
stars: 139
forks: 42
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-25T20:28:49Z"
lastCommitAt: "2026-12-04T20:27:52Z"
lastReleaseAt: "2026-10-28T19:06:22Z"
status: "newborn"
tags: ["release_machine"]
healthScore: 99
undervaluedScore: 37
maintainers: ["CIAUB"]
openGraphImageUrl: "https://opengraph.githubassets.com/00209c6ae2948fa61ac88255b1c9bca72339978ee8aaf5fec5d7c6883ea796dc/CIAUB/C-Tunnel"
---

# C-Tunnel

Forward ports from one Iran server to one or more Kharej servers. Each peer has its own tunnel, routes and service. Set up both ends from the terminal, then use the web panel to check connectivity and traffic.

## Quick install

Run on **both servers**. Use Linux with systemd and root access. Allow the port or IP protocol required by your chosen transport at both ends.

```bash
curl -fsSLo install.sh https://raw.githubusercontent.com/CIAUB/C-Tunnel/main/install.sh &&
  sudo bash install.sh &&
  sudo ctunnel
```

The installer selects the latest stable release and checks downloads against its SHA256SUMS. To select this release explicitly, run `sudo bash install.sh v2.2.0`.

## Connect the two servers

1. Open `sudo ctunnel` and select **Setup Iran**. Choose a method, enter the peer IP and set the ports to forward.
2. Transfer the setup link privately. On the second server, select **Setup Kharej** and paste the link.
3. Run `sudo ctunnel status` to inspect the service and traffic. Send traffic through a forwarded port to check the full path.

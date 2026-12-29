---
repo: "LucaRickli/guacscale"
name: "guacscale"
description: "Browser-based remote access powered by a WebAssembly Tailscale client"
readmeQualityOk: true
url: "https://github.com/LucaRickli/guacscale"
language: "Svelte"
languages: ["Svelte", "TypeScript", "Rust"]
languagePcts: [40, 26, 22]
topics: ["headscale", "headscale-ui", "rdp-client", "ssh-client", "vnc-client"]
stars: 113
forks: 10
openIssues: 3
closedIssues: 8
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2025-03-23T20:12:11Z"
lastCommitAt: "2026-12-29T17:38:07Z"
lastReleaseAt: "2025-06-06T18:01:16Z"
status: "thriving"
tags: []
healthScore: 62
undervaluedScore: 24
maintainers: ["LucaRickli", "dotWee", "Copilot"]
openGraphImageUrl: "https://opengraph.githubassets.com/48afe100a95cfdf13c33bd7236d5485eb55b69ef8b752b450fc814344e2251a6/LucaRickli/guacscale"
---

# Guacscale

A browser-based SSH, VNC and RDP client for [Headscale](https://github.com/juanfont/headscale) and other Tailscale control servers.

## Features

- **Browser-Based Remote Access:**
  - **SSH:** Get a secure command-line terminal to any of your devices. Powered by [Tailscale-SSH](https://tailscale.com/kb/1193/tailscale-ssh).
  - **VNC:** Access and control the graphical desktop of your remote machines.
  - **RDP:** Securely connect to your Windows devices.

- **Secure & Stateless:** Designed with security and simplicity in mind. It doesn't need its own database or separate authentication and integrates seamlessly into your existing infrastructure without adding complexity.

- **Works with most control servers**: Behaves similar to native clients, so it’s compatible with any compliant control server.

## Documentation

- [Architecture](https://github.com/LucaRickli/guacscale/blob/HEAD/docs/architecture.md)
- [Build From Source](https://github.com/LucaRickli/guacscale/blob/HEAD/docs/build.md)
- [Configuration](https://github.com/LucaRickli/guacscale/blob/HEAD/docs/configuration.md)
- [Deploy](https://github.com/LucaRickli/guacscale/blob/HEAD/docs/deploy.md)

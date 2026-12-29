---
repo: "raemote/raemote_cli"
name: "raemote_cli"
description: "Your self-hosted apps served to your phone, end-to-end encrypted and privately."
readmeQualityOk: true
url: "https://github.com/raemote/raemote_cli"
homepage: "https://raemote.github.io/"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
topics: ["iroh", "p2p", "p2p-network", "remote", "remote-access", "remote-development"]
stars: 55
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 6
createdAt: "2026-09-14T06:28:00Z"
lastCommitAt: "2026-12-29T08:03:31Z"
lastReleaseAt: "2026-12-04T09:45:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 77
undervaluedScore: 35
maintainers: ["pppkin"]
openGraphImageUrl: "https://opengraph.githubassets.com/ee41e11d65dc26aef3d6349f42480a332e6a0fe61d2d432b7b4b76eb3d116447/raemote/raemote_cli"
---

# Raemote

Use the web apps running on your computer — from your phone, laptop, anywhere.

`raemoted` is a small server daemon you run on your own machine. It finds the web UIs
already running there — dashboards, admin panels, dev servers, anything on
`http://localhost` (apps with native clients like Jellyfin or Home Assistant work
too) — and makes them reachable from two clients that ship with it:
the **Raemote iOS app** and **`raemote connect`**, a browser client that serves
the same apps from any computer. No account, no VPN, no port forwarding: the
connection is end-to-end encrypted and goes direct when it can, otherwise
through a public relay.

On the same LAN, `raemoted` advertises its iroh endpoint over Bonjour
(`_irohv1._udp`), so clients can connect directly without waiting for relay or
public DNS discovery. iOS asks for Local Network permission on first use.

Think of this as an encrypted, p2p, zero-config reverse proxy.

## Install

macOS (Apple Silicon, Intel) or Linux (x86_64, arm64 — a Raspberry Pi works):

```sh
curl -fsSL https://github.com/raemote/raemote_cli/raw/main/install.sh | sh
```

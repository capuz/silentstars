---
repo: "mddanish/VaultOS"
name: "VaultOS"
description: "VaultOS is a terminal-based user interface (TUI) for managing \"Desktop\" Docker containers."
readmeQualityOk: true
url: "https://github.com/mddanish/VaultOS"
homepage: "https://github.com/mddanish/VaultOS"
language: "Python"
languages: ["Python"]
languagePcts: [81]
topics: ["alpine", "archlinux", "cotainerisation", "debian", "docker", "fedora", "linuxserver", "python", "tui", "ubuntu"]
stars: 18
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-01-11T21:09:07Z"
lastCommitAt: "2026-12-07T12:33:07Z"
lastReleaseAt: "2026-12-07T07:19:52Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 63
maintainers: ["claude", "mddanish"]
openGraphImageUrl: "https://opengraph.githubassets.com/4c057b4661942d4b2d95ff740993c34e8232015d9a7e65a9aff09eaa425420ad/mddanish/VaultOS"
---

# VaultOS
### A Simple Desktop Container Manager

VaultOS is a terminal-based user interface (TUI), with an optional web dashboard, for managing "Desktop" Docker containers. It allows you to effortlessly spin up ephemeral or persistent Linux desktop environments (like Alpine XFCE, Ubuntu KDE, etc.) accessible directly via your web browser.

Built with Python and [Textual](https://textual.textualize.io/).

---

## 🏗️ Features

*   **Dashboards**: Real-time overview of active containers with connection status and live CPU / memory usage, plus Docker host details and the downloaded VaultOS images.
*   **Desktop Login**: Optional username and password for the web desktop (webtop HTTP basic auth).
*   **Resource Limits**: Choose CPU cores and memory per container.
*   **Templates**: Save wizard settings as named presets and reuse them.
*   **Hardened Desktops**: Optional lock-down for shared or kiosk-style desktops.
*   **GPU Acceleration**: Optional Intel/AMD GPU passthrough (`/dev/dri`) on Linux hosts.
*   **Image Cleanup**: See which VaultOS images are unused and free disk space. Only VaultOS's own tags are removed; images any container uses are kept.

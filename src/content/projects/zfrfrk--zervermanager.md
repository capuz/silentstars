---
repo: "ZFRFRK/Zervermanager"
name: "Zervermanager"
description: "A tool to manage primarly debian12 server"
readmeQualityOk: true
url: "https://github.com/ZFRFRK/Zervermanager"
language: "Python"
languages: ["Python", "CSS", "JavaScript"]
languagePcts: [41, 31, 20]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-06-09T08:10:51Z"
lastCommitAt: "2026-12-26T23:41:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 81
undervaluedScore: 39
maintainers: ["ZFRFRK"]
openGraphImageUrl: "https://opengraph.githubassets.com/2219cbbb14c5278da518e6077ce475b626595a62e1f322dd407f448b567285f8/ZFRFRK/Zervermanager"
---

# Zervermanager

**A Debian and Ubuntu Server manager with a browser UI and a terminal menu: sites, DNS, mail, databases, Docker and a live shell.**

No `pip` installs.

> **Security:** the web UI includes a shell, usually as root, and has **no password until you set one** with `sudo python3 zervermanager.py passwd`. It uses plain HTTP, so use it only on a trusted network or over Tailscale.

## Install

```bash
git clone https://github.com/ZFRFRK/Zervermanager.git
cd Zervermanager
sudo bash install.sh
sudo zervermanager
```

`install.sh` copies the program to `/opt/zervermanager/app`, adds the `zervermanager` command and tab completion. Run it again to update. `sudo bash install.sh --uninstall` removes the program and keeps your data.

## Quick start

To run without installing:

```bash
git clone https://github.com/ZFRFRK/Zervermanager.git
cd Zervermanager
sudo python3 zervermanager.py
```

Keep `zm/` and `web_config/` next to `zervermanager.py`.

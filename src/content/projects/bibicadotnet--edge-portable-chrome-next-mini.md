---
repo: "bibicadotnet/edge-portable-chrome-next-mini"
name: "edge-portable-chrome-next-mini"
description: "Microsoft Edge (Stable, Beta, Dev, Canary) Portable v2 with Chrome++ Next Mini"
readmeQualityOk: true
url: "https://github.com/bibicadotnet/edge-portable-chrome-next-mini"
homepage: "https://edgev2.bibica.net"
language: "PowerShell"
languages: ["PowerShell", "HTML"]
languagePcts: [66, 21]
topics: ["microsoft-edge", "portable"]
stars: 20
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-06-03T18:55:36Z"
lastCommitAt: "2026-12-27T12:44:48Z"
lastReleaseAt: "2026-07-11T03:44:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 69
undervaluedScore: 36
maintainers: ["github-actions[bot]", "bibicadotnet"]
openGraphImageUrl: "https://opengraph.githubassets.com/a8ec0dafc4205f53b7bff66832ece4f38c4fd1f7dbc0f1d31ae45fe29d6e6912/bibicadotnet/edge-portable-chrome-next-mini"
---

# Microsoft Edge (Stable, Beta, Dev, Canary) Portable v2

No installation required. Keeps all history, cookies, extensions, and settings intact even when moved to another folder or device.

> **Security note:** Passwords and cookies are not tied to your Windows account. Anyone who copies the `Data` folder may be able to read them, so keep it private.

---

## Registry Isolation & Multi-Version Support

Microsoft Edge Multi Portable v2 configures the registry in a separate branch: `[HKEY_CURRENT_USER\SOFTWARE\Policies\Microsoft\Edge_Portable]`. It does not share policy branches with, or modify the settings of, the installed Edge.

This architecture allows you to run multiple Edge versions simultaneously (such as installed Edge alongside Portable builds, or different Portable releases like v110, v138, v148).

### Update / Migration Instructions:
1. Delete old `debloater.reg` / `debloat.reg` and `chrome++.ini` files if upgrading from older versions.
2. Run `update.bat` to update to the latest configuration files.
3. Run `debloat.reg` or `debloater-gui.bat` to apply registry settings to the new isolated branch.

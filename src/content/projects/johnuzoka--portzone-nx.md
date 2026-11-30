---
repo: "JohnUzoka/portzone-nx"
name: "portzone-nx"
description: "Switch manager for GitHub game ports that need your own game files"
readmeQualityOk: true
url: "https://github.com/JohnUzoka/portzone-nx"
language: "C++"
languages: ["C++", "HTML"]
languagePcts: [65, 27]
stars: 47
forks: 1
openIssues: 1
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2026-11-26T19:07:48Z"
lastCommitAt: "2026-11-30T19:30:07Z"
lastReleaseAt: "2026-11-28T17:38:42Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 95
undervaluedScore: 40
maintainers: ["JohnUzoka", "github-actions[bot]", "yassinsolim"]
openGraphImageUrl: "https://opengraph.githubassets.com/f91124da2d20fc57940bc87eb89d290dcc99004311a250cf34cc14c2ea5ea2fa/JohnUzoka/portzone-nx"
---

# PortZone

A Switch homebrew app for GitHub game projects that need your own game files. It lists the ports in this repository's
[store](https://github.com/JohnUzoka/portzone-nx/blob/HEAD/store/), installs and updates them from their GitHub releases, and puts your game files where each one needs
them, sent from a phone or PC or found on the SD card.

- **Players**: copy `portzone.nro` from the [releases](https://github.com/JohnUzoka/portzone-nx/releases) to
  `switch/` on your SD card. How it works: [docs/using.md](https://github.com/JohnUzoka/portzone-nx/blob/HEAD/docs/using.md).
- **Porters**: your port is probably already listed. Nothing goes in your repository: the store keeps your port's
  install file (one-button installs, a checklist of the player's files, automatic file placement), and you change it
  by pull request or issue: [docs/portzone-json.md](https://github.com/JohnUzoka/portzone-nx/blob/HEAD/docs/portzone-json.md).
- **Adding a port to the store**: [open an issue](https://github.com/JohnUzoka/portzone-nx/issues/new?template=add-port.yml)
  with the "Add a port" form; the store lists it.

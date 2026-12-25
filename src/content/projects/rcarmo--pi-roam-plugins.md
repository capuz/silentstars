---
repo: "rcarmo/pi-roam-plugins"
name: "pi-roam-plugins"
description: "Pi Roam plugin repository"
readmeQualityOk: true
url: "https://github.com/rcarmo/pi-roam-plugins"
homepage: "https://rcarmo.github.io/pi-roam-plugins/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
topics: ["pi-roam", "pi-roam-integration", "pi-roam-plugin", "pi-roam-plugins"]
stars: 43
forks: 5
openIssues: 11
closedIssues: 20
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-23T10:21:28Z"
lastCommitAt: "2026-12-25T10:58:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 93
undervaluedScore: 38
maintainers: ["rcarmo", "nesyeklaf"]
openGraphImageUrl: "https://opengraph.githubassets.com/3b6ef824b5670ba9a198e85d866d1bab0eda5fa52bada2b8efdb03567b9ab155/rcarmo/pi-roam-plugins"
---

# <picture><source media="(prefers-color-scheme: dark)" srcset="assets/icons/dark/brand.svg" /><img src="https://raw.githubusercontent.com/rcarmo/pi-roam-plugins/HEAD/assets/icons/light/brand.svg" width="36" height="36" align="top" alt="" /></picture> pi-roam-plugins

Community and operator plugins for **Pi Roam** (`@earendil-works/pi-roam`). Every plugin ships with `"default": "off"`, so adding this repository once populates **Settings → This Pi → Plugins → Yours** as an opt-in catalogue where individual capabilities can be switched on or off live without restarting the server.

Browse the full catalogue and planned roadmap at **[rcarmo.github.io/pi-roam-plugins](https://rcarmo.github.io/pi-roam-plugins/)**.

## Install

From the **Plugins** view in Pi Roam (**Add plugin**), enter `git:github.com/rcarmo/pi-roam-plugins`, or install from the CLI:

```sh
pi-roam plugin install git:github.com/rcarmo/pi-roam-plugins --yes
pi-roam plugin on rcarmo.themes rcarmo.powertoys rcarmo.subscriptions
```

For declarative configuration in `pi.json`:

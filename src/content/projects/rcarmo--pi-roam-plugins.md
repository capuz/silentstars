---
repo: "rcarmo/pi-roam-plugins"
name: "pi-roam-plugins"
description: "Pi Roam plugin repository"
readmeQualityOk: true
url: "https://github.com/rcarmo/pi-roam-plugins"
homepage: "https://rcarmo.github.io/pi-roam-plugins/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
topics: ["pi-roam", "pi-roam-integration", "pi-roam-plugin", "pi-roam-plugins"]
stars: 84
forks: 12
openIssues: 37
closedIssues: 94
watchers: 0
contributors: 5
recentReleases: 8
createdAt: "2026-12-23T10:21:28Z"
lastCommitAt: "2026-12-29T17:39:23Z"
lastReleaseAt: "2026-12-27T19:08:23Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 39
maintainers: ["rcarmo", "tututuhehehe"]
openGraphImageUrl: "https://opengraph.githubassets.com/43b40e7c07bbf1cff1ef3adb47c9cf7272f0e2930dff8e128809245d5b67469b/rcarmo/pi-roam-plugins"
---

# <picture><source media="(prefers-color-scheme: dark)" srcset="assets/icons/dark/brand.svg" /><img src="https://raw.githubusercontent.com/rcarmo/pi-roam-plugins/HEAD/assets/icons/light/brand.svg" width="36" height="36" align="top" alt="" /></picture> pi-roam-plugins

Community and operator plugins for **Pi Roam** (`@earendil-works/pi-roam`). Every plugin ships with `"default": "off"`.

They appear under **Settings → This Pi → Plugins → Yours**. Switch on the ones you want; the change applies live, without restarting the server.

Browse the catalogue and roadmap at **[rcarmo.github.io/pi-roam-plugins](https://rcarmo.github.io/pi-roam-plugins/)**.

## Install

From the **Plugins** view in Pi Roam (**Add plugin**), enter `git:github.com/rcarmo/pi-roam-plugins`, or install from the CLI:

```sh
pi-roam plugin install git:github.com/rcarmo/pi-roam-plugins --yes
pi-roam plugin on rcarmo.themes rcarmo.powertoys rcarmo.subscriptions
```

For declarative configuration in `pi.json`:

```json
{
  "plugins": {
    "sources": ["git:github.com/rcarmo/pi-roam-plugins"],
    "on": ["rcarmo.themes", "rcarmo.powertoys", "rcarmo.subscriptions"]
  }
}
```

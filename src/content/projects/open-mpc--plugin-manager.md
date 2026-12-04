---
repo: "open-mpc/plugin-manager"
name: "plugin-manager"
description: "OpenMPC Plugin Manager: a VST that browses the Open MPC catalog and installs, updates and removes plugins on the MPC itself"
readmeQualityOk: true
url: "https://github.com/open-mpc/plugin-manager"
homepage: "https://open-mpc.github.io/install.html"
language: "C"
languages: ["C"]
languagePcts: [82]
stars: 7
forks: 2
openIssues: 7
closedIssues: 12
watchers: 1
contributors: 5
recentReleases: 10
createdAt: "2026-11-13T03:50:01Z"
lastCommitAt: "2026-12-04T04:36:04Z"
lastReleaseAt: "2026-11-24T01:41:03Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 92
undervaluedScore: 62
maintainers: ["sd88me", "jacob-sabella", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/995c3b65c84e17da32924de561fedb28bada74fa0d757b7a071c1bb6c7eab92c/open-mpc/plugin-manager"
---

# OpenMPC Plugin Manager VST

> **Repo.** This is the Plugin Manager's own repo since 2026-11 (it lived in `tools/plugin_manager_g2` of
> [open-mpc/mpc-vst-plugins](https://github.com/open-mpc/mpc-vst-plugins), whose history is kept here). It builds with that repo's
> wrapper and tools: point `MPC_VST` at a checkout of it (`MPC_VST=../mpc-vst-plugins tests/run.sh`, `vst/build_themes.sh aarch64`).
> CI pins it with `TOOLS_REF` in `.github/workflows/plugin-manager.yml`. Releases up to 1.1.0 are in the old repo.

> **Name.** The plugin is called the **OpenMPC Plugin Manager VST** (it used to be called "G2", which people took for a Gen2-only plugin: it runs on Gen1, Force and Gen2). Until its next release the name it shows on the device, its folder and its files still say "Plugin Manager G2" (`Plugin-Manager-G2-<version>-mpc-<armv7|aarch64>.zip`, catalog id `plugin-manager-g2`); those identifiers stay so installs and updates keep working.

---
repo: "wadejbeckett/ispconfig-theme-customizer"
name: "ispconfig-theme-customizer"
description: "Brandable front-end for ISPConfig: two designs (clarity, classic) and a Branding page for logo, name and colours. No core files modified."
readmeQualityOk: true
url: "https://github.com/wadejbeckett/ispconfig-theme-customizer"
language: "PHP"
languages: ["PHP"]
languagePcts: [54]
topics: ["control-panel", "dark-theme", "ispconfig", "theme", "clarity"]
stars: 10
forks: 2
openIssues: 0
closedIssues: 4
watchers: 1
contributors: 3
recentReleases: 3
createdAt: "2026-07-09T09:47:11Z"
lastCommitAt: "2026-12-29T17:35:33Z"
lastReleaseAt: "2026-11-05T06:09:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 95
undervaluedScore: 40
maintainers: ["wadejbeckett", "claude", "HSorgYves"]
openGraphImageUrl: "https://opengraph.githubassets.com/700d86678bfd482c67315c715ac8fa2dbd68cfafed0b36f3b4bc107866d708a3/wadejbeckett/ispconfig-theme-customizer"
fundingLinks: ["CUSTOM:https://github.com/wadejbeckett/ispconfig-theme-customizer#support-this-project"]
---

# ISPConfig Theme Customizer

> **ISPConfig 3.4 and later do not need this extension.** ISPConfig 3.4 includes the Clarity design as its default and has its own branding settings under *System → Main Config → Branding*, both based on this project. This extension is for ISPConfig 3.3. Before you update a panel to 3.4, read [Moving to ISPConfig 3.4](https://github.com/wadejbeckett/ispconfig-theme-customizer/blob/HEAD/UPGRADING.md#moving-to-ispconfig-34).

An extension for the [ISPConfig](https://www.ispconfig.org/) control panel that makes the panel brandable. It replaces the panel's front end with one of two designs and adds an admin-only **Branding** page where you set the logo, panel name, accent colour and login details, instead of editing files by hand. The two designs are `clarity`, a dark and light interface built on VMware Clarity's design tokens, and `classic`, the stock ISPConfig look with the same branding applied; both read the same settings, so the Branding page drives either one. Everything it installs is additive — a theme directory under `interface/web/themes/` and a module directory under `interface/web/customizer/`.

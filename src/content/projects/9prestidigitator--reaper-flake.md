---
repo: "9Prestidigitator/reaper-flake"
name: "reaper-flake"
description: "Declare your REAPER configurations"
readmeQualityOk: true
url: "https://github.com/9Prestidigitator/reaper-flake"
language: "Nix"
languages: ["Nix", "Python"]
languagePcts: [75, 25]
stars: 46
forks: 3
openIssues: 0
closedIssues: 5
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-06-10T06:35:37Z"
lastCommitAt: "2026-12-16T02:02:40Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 38
maintainers: ["9Prestidigitator", "bernelius"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1264748911/c6648ec8-89ab-4686-9e27-a7d734d1e6b1"
---

# reaper-flake

Declarative REAPER packages and Home Manager configuration with Nix.

reaper-flake provides a Home Manager module for configuring REAPER on NixOS, other Linux systems, and macOS. It also packages REAPER, ReaPack, SWS, ReaImGui, js_ReaScriptAPI, themes, and the experimental [Wayland SWELL library](#native-wayland-swell).

The module updates only the values declared in Nix. REAPER remains free to manage its other settings and runtime state, so you can continue using the GUI for options that are not yet exposed.

## Quick start

Add the flake to your inputs:

```nix
{
  inputs.reaper-flake.url = "github:9Prestidigitator/reaper-flake";
}
```

Import the Home Manager module and enable REAPER in the Home Manager configuration for your user. For example, a minimal standalone Home Manager flake could look like this:

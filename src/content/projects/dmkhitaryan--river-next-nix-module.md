---
repo: "dmkhitaryan/river-next-nix-module"
name: "river-next-nix-module"
description: "NixOS module + package for the River compositor (0.4.0+), with window managers that support it."
readmeQualityOk: true
url: "https://github.com/dmkhitaryan/river-next-nix-module"
language: "Nix"
languages: ["Nix", "Shell"]
languagePcts: [75, 24]
stars: 22
forks: 6
openIssues: 0
closedIssues: 36
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2026-02-22T11:45:39Z"
lastCommitAt: "2026-12-22T20:21:21Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 97
undervaluedScore: 41
maintainers: ["dmkhitaryan"]
openGraphImageUrl: "https://opengraph.githubassets.com/3dcc6e330b3adf2c3b07a83eac664431aa8f1f112a8cb0519a1984f1e3db705d/dmkhitaryan/river-next-nix-module"
---

# NixOS module for River 0.4.0+ (AKA `river-next`)

While the new iteration of `river` now exists in Nixpkgs, given how the compositor works, a dozen or so of window managers would still need to be packaged to actually run something in it. This repository does exactly that: it builds the new River package, along with all supported window managers (see below) and a NixOS module. 

I plan to update packages roughly once a week, ideally on Mondays. Package versions (aside from River) will reflect this if they receive changes. Later I plan to adjust this to update based on their actual commit histories.  
**Last package update: 23-12-2026.**

This is the **main** branch, thus all the packages here are pulling changes against their respective main branches. Combined with their varying development statuses, there is **always non-zero chance of a breaking change**!  
If you are looking for something less unstable, I suggest looking at the [stable](https://github.com/dmkhitaryan/river-next-nix-module/tree/stable) branch.

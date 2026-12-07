---
repo: "fractuscontext/wine-darwin-nix"
name: "wine-darwin-nix"
description: "Wine macOS builds (ARM64/FEX + Rosetta 2) with DXMT & Steam/CEF patches; Built with Nix ❄️"
readmeQualityOk: true
url: "https://github.com/fractuscontext/wine-darwin-nix"
language: "Nix"
languages: ["Nix", "Python"]
languagePcts: [60, 31]
topics: ["nix", "nixos", "nixpkgs", "wine", "llvm", "clang"]
stars: 16
forks: 2
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-07-26T13:46:53Z"
lastCommitAt: "2026-12-07T12:29:06Z"
lastReleaseAt: "2026-12-07T12:10:44Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 92
undervaluedScore: 55
maintainers: ["fractuscontext", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/b0862b15073673c0cad67549712416cce6e5ca316976a672adb85a60fcd01beb/fractuscontext/wine-darwin-nix"
---

# Wine builds for macOS, made with Nix ❄️

This repo provides:

- 11.23 / 12.0+: native ARM64 with FEX, no Rosetta needed
- 11.0-11.22: Rosetta 2
- Patched builds: Steam/CEF fixes, [DXMT](https://github.com/3Shain/dxmt) for D3D10/11, [WineMetalGL](https://github.com/metalsharp/WineMetalGL) for OpenGL up to 4.6

This README has a few parts:

- Normal users: [Download and run Wine](#getting-started-for-normal-users), if you just want a `.zip` to run Windows apps
- Nix users: [add Wine to your packages](#getting-started-for-nix-users), and pick your own patches
- [Build from source](#build-from-source-with-nix) with Nix: [Wine](#build-wine), [portable Wine](#make-it-portable) (no Nix needed at runtime), [FEX](#build-fex-dlls), [DXMT with LLVM](#build-dxmt-and-llvm), and [WineMetalGL](#build-winemetalgl)
- [Troubleshooting](#troubleshooting), if something doesn't work

Proudly built with [](https://nixos.org/) on GitHub Actions, stripped of Xcode, and with reproducible build steps.

---
repo: "cinderflaer/octopus"
name: "octopus"
description: "Low-RAM Gecko/Fission browser runtime, drop-in allocator, smart cache, and Code-Mode Browser-Use MCP written in Pure Blood v0.0.25."
readmeQualityOk: true
url: "https://github.com/cinderflaer/octopus"
homepage: "https://github.com/cinderflaer/fireblood/releases"
language: "C++"
languages: ["C++"]
languagePcts: [76]
topics: ["allocator", "blood-lang", "browser", "browser-use", "firefox", "gecko", "linux", "low-memory", "marionette", "mcp"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-12-26T20:40:20Z"
lastCommitAt: "2026-12-29T12:02:37Z"
lastReleaseAt: "2026-12-27T02:14:31Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 68
maintainers: ["cinderflaer", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/b2f3760ad4fbd386c8273312fb4a6a4301edecc70d2936f4be646e9145ee1b74/cinderflaer/octopus"
---

Octopus is a low-RAM browser runtime, drop-in `LD_PRELOAD` allocator, working-set reaper daemon, universal bounded preconnect/hover-preload/audio-skip cache engine, and **Code-Mode Browser-Use MCP server** for Gecko/Fission. All six packages (`50` source and test `.blood` files, `57` total `.blood` files) compile with **Pure Blood `v0.0.26`** with zero Gecko C++ rebuilds, zero `.c`/`.h` helpers, zero Python, and zero Shell scripts.

> *Formerly Fireblood — internal CLI, package, extension ID, and profile paths remain `fireblood*` for backwards compatibility.*

> **Status:** `v0.1.9` ships `51/51` passing Linux workspace tests, `5/5` native Windows tests, and `0` `blood lint` findings across all six packages. Verification runs inside disposable [`vsection v0.0.4`](https://github.com/cinderflaer/Vsection) rootless FHS sandboxes via [`/system.conf`](https://github.com/cinderflaer/octopus/blob/HEAD/system.conf), and [`/.github/workflows/release.yml`](https://github.com/cinderflaer/octopus/blob/HEAD/.github/workflows/release.yml) builds Linux tarballs plus Windows Inno Setup `.exe` installers.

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
stars: 9
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-12-26T20:40:20Z"
lastCommitAt: "2026-12-29T17:40:18Z"
lastReleaseAt: "2026-12-27T02:14:31Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 63
maintainers: ["cinderflaer", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/07fd99f631e601d1e3c42dbfc23b69661fe4ef9e6f24e5da6ff6014d77dbf4a0/cinderflaer/octopus"
---

Octopus is a low-RAM browser runtime, drop-in `LD_PRELOAD` allocator, working-set reaper daemon, universal bounded preconnect/hover-preload/audio-skip cache engine, and **Code-Mode Browser-Use MCP server** for Gecko/Fission. All six packages (`50` source and test `.blood` files, `57` total `.blood` files) compile with **Pure Blood `v0.0.26`** with zero Gecko C++ rebuilds, zero `.c`/`.h` helpers, zero Python, and zero Shell scripts.

> *Formerly Fireblood — internal CLI, package, extension ID, and profile paths remain `fireblood*` for backwards compatibility.*

> **Status:** `v0.1.9` ships `51/51` passing Linux workspace tests, `5/5` native Windows tests, and `0` `blood lint` findings across all six packages. Verification runs inside disposable [`vsection v0.0.4`](https://github.com/cinderflaer/Vsection) rootless FHS sandboxes via [`/system.conf`](https://github.com/cinderflaer/octopus/blob/HEAD/system.conf), and [`/.github/workflows/release.yml`](https://github.com/cinderflaer/octopus/blob/HEAD/.github/workflows/release.yml) builds Linux tarballs plus Windows Inno Setup `.exe` installers.

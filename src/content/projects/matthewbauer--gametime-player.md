---
repo: "matthewbauer/gametime-player"
name: "gametime-player"
description: "A super simple JS-based libretro frontend"
readmeQualityOk: true
url: "https://github.com/matthewbauer/gametime-player"
homepage: "https://matthewbauer.us/gametime-player/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [60]
stars: 38
forks: 73
openIssues: 46
closedIssues: 38
watchers: 9
contributors: 5
recentReleases: 0
createdAt: "2015-04-20T02:30:23Z"
lastCommitAt: "2026-12-29T17:36:41Z"
lastReleaseAt: "2015-11-05T02:42:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 89
undervaluedScore: 42
maintainers: ["matthewbauer"]
openGraphImageUrl: "https://opengraph.githubassets.com/861ec53759c758182fbca2a820569b9b7df91eeeac4e7cbb2c9ba32c94cc9bbd/matthewbauer/gametime-player"
---

# gametime-player

A super simple JavaScript based libretro frontend.

## Demo

A running demo is available at https://matthewbauer.us/gametime-player/. There's also a Chrome App (built from the chrome branch) available at https://chrome.google.com/webstore/detail/gpemu/jhficiigpnhhaojldmanflihieepanbb.

## Installing

You need [Nix](https://nixos.org) with flakes.

```sh
git clone --recursive https://github.com/matthewbauer/gametime-player.git
cd gametime-player
nix build -o vendor
nix run .#serve
```

Then open [localhost:8080](http://localhost:8080).

`nix build` compiles the emulator cores to WebAssembly with Emscripten, using
the sources nixpkgs pins for its own libretro cores, and puts them in `vendor/`
along with the few JavaScript libraries the page uses. The page itself has no
build step.

To deploy, build the whole site (the page, `vendor/` and the overlays it
uses) and publish the result:

```sh
nix build '.?submodules=1#site'   # the overlays are a git submodule
cp -rL result <somewhere to publish>
```

Other useful commands:

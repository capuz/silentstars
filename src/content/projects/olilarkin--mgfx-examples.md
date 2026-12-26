---
repo: "olilarkin/mgfx-examples"
name: "mgfx-examples"
description: "JavaScript Examples for MGFX runtime"
readmeQualityOk: true
url: "https://github.com/olilarkin/mgfx-examples"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [83]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-23T23:48:59Z"
lastCommitAt: "2026-12-26T12:01:52Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 14
maintainers: ["olilarkin"]
openGraphImageUrl: "https://opengraph.githubassets.com/1cacd5e3de097d18b0810e4e9c9a20f25146ef7aff8ead0c4cabcca1f287b000/olilarkin/mgfx-examples"
---

# MGFX examples

JavaScript and TypeScript sketches for [MGFX](https://github.com/olilarkin/mgfx), a graphics framework for audiovisual artworks, games and audio plugin interfaces.

| | | |
| :---: | :---: | :---: |
| <br>Lantern | <br>Mycelium ball | <br>Pelagia |
| <br>Pinboard | <br>Pool Synth | <br>Turnstone |
| <br>Mycelium | <br>In Bloom | <br>Koi pond |
| <br>The Long Way Up | <br>Spiral | <br>Alpacalypse |
| <br>Sample Accurate | <br>Kaleidoscope | <br>[Wet Show](https://github.com/olilarkin/mgfx-examples/blob/HEAD/wet_show.js) |

## Running

Install the `mgfx` command with Homebrew, or [build it from source](https://github.com/olilarkin/mgfx#building).

```sh
brew install olilarkin/tap/mgfx
```

Then run any sketch from the root of this repository:

```sh
mgfx run lantern.js
mgfx run typescript/koi.ts --width 960 --height 640
```

TypeScript sketches also need [esbuild](https://esbuild.github.io) on your PATH (`brew install esbuild`).

Add `--watch` to reload when you save the script, or `--fullscreen` to fill the screen. `mgfx run --help` lists the other options.

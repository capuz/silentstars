---
repo: "aparty1337/kspkg-viewer"
name: "kspkg-viewer"
description: "Browse Assetto Corsa EVO packages, view cars in 3D, build mods that load, add game languages"
readmeQualityOk: true
url: "https://github.com/aparty1337/kspkg-viewer"
language: "Rust"
languages: ["Rust", "Svelte"]
languagePcts: [63, 20]
topics: ["assetto-corsa", "assetto-corsa-evo", "modding", "rust", "svelte", "tauri", "threejs", "kspkg"]
stars: 25
forks: 3
openIssues: 1
closedIssues: 0
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2025-01-18T10:23:33Z"
lastCommitAt: "2026-12-29T15:48:08Z"
lastReleaseAt: "2025-02-01T22:28:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 25
maintainers: ["aparty1337"]
openGraphImageUrl: "https://opengraph.githubassets.com/9f70da062d6ea45d597ef1c4bc7539e7e74d28756cb775c02846e53ece4fc072/aparty1337/kspkg-viewer"
---

**Open up Assetto Corsa EVO: browse its files, see its cars in 3D, build mods that actually load, and teach the game new languages.**

> *"We took a perfectly good hand-written C++ core and had it professionally re-slopped in Rust. Thank you, Opus. It even has tests now, which is frankly insulting."*

## Features

- **Browse and search** every file of `content.kspkg` and of any mod, with tabs and a preview per file type.
- **Cars in 3D** with their liveries, rims and levels of detail. Any mesh, too.
- **Textures** from BC1 to BC7 and HDR, with mips, layers and single channels. Images, fonts and code as well; everything else as hex and strings.
- **Game data with real field names**: `.car`, `.material`, `.scene` and about a hundred other formats, decoded with the schemas in your own copy of the game. Paths inside files are links.
- **Extract** files, folders or search results, textures as PNG or DDS if you like.
- **Compare** two packages: text and game data line by line, textures side by side.
- **Mods**: build a package from files or folders, and see which files of your installed mods the game really uses.

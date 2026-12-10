---
repo: "open-southeners/GLTFQuickLook"
name: "GLTFQuickLook"
description: "Modernised version of GLTF quick look MacOS plugin. Tested on MacOS 26+"
readmeQualityOk: true
url: "https://github.com/open-southeners/GLTFQuickLook"
language: "C"
languages: ["C", "Swift", "Objective-C", "Makefile"]
languagePcts: [31, 27, 22, 20]
topics: ["macos", "macos-app", "quicklook", "quicklook-extension"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-04-28T17:15:20Z"
lastCommitAt: "2026-12-10T15:54:39Z"
lastReleaseAt: "2026-04-28T19:00:10Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 100
undervaluedScore: 22
maintainers: ["d8vjork"]
openGraphImageUrl: "https://opengraph.githubassets.com/c4a7ada32a5349b9110c780a3a7021ae882b4778bd77eb49b293c51de70563ce/open-southeners/GLTFQuickLook"
fundingLinks: ["GITHUB:https://github.com/magicien"]
---

# GLTFQuickLook

macOS Quick Look support for glTF (`.gltf`) and glTF Binary (`.glb`) files — preview them by pressing Space in Finder, and get rendered thumbnails in Finder/Spotlight.

A modernized rewrite of [magicien/GLTFQuickLook](https://github.com/magicien/GLTFQuickLook), updated for macOS 26. The original was a `.qlgenerator` CFPlugin (Apple deprecated that mechanism); this version is a regular app that ships two App Extensions, which is the supported way to provide Quick Look on current macOS.

## Requirements

- macOS 12 (Monterey) or later. Tested on macOS 26.
- Apple Silicon or Intel.

## Install

### Homebrew

Install from the Open Southeners tap:

```sh
brew install --cask open-southeners/tap/gltfquicklook
```

Or add the tap first:

```sh
brew tap open-southeners/tap
brew install --cask gltfquicklook
```

After installation, launch **GLTFQuickLook** once. macOS registers the embedded Quick Look extensions on first launch; after that you can quit the app, it does not need to keep running.

---
repo: "imfing/primage"
name: "primage"
description: "A fast CLI for compressing and converting images (JPEG, PNG, WebP, AVIF, QOI)"
readmeQualityOk: true
url: "https://github.com/imfing/primage"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 13
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-07-18T10:33:31Z"
lastCommitAt: "2026-12-12T21:28:55Z"
lastReleaseAt: "2026-09-15T00:24:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 61
undervaluedScore: 16
maintainers: ["imfing"]
openGraphImageUrl: "https://opengraph.githubassets.com/6a00b0c0f64e33938da1d2ea225b783f6f4526e620f9902bd984152f8ca6f3e3/imfing/primage"
---

# primage

A fast native CLI for compressing, converting and resizing images. Think of it
as the common [Squoosh](https://github.com/GoogleChromeLabs/squoosh) workflows,
available from your terminal and scriptable across whole batches of images.

- Encode JPEG with MozJPEG, optimized PNG with OxiPNG, lossy or lossless WebP,
  AVIF with ravif/rav1e, and QOI.
- Honor EXIF orientation, then resize, constrain dimensions or rotate.
- Process batches in parallel across CPU cores.
- Preview images at native terminal pixel resolution with the Kitty graphics
  protocol on supported Unix terminals.
- Use self-contained release binaries with codec libraries compiled in.

```console
$ primage photo.png -f avif
photo.png → photo.avif  3.3 MB → 44.0 KB  (-98.7%)
```

## Installation

```sh
# Homebrew (macOS and Linux)
brew install --cask imfing/tap/primage

# Cargo (macOS, Linux and Windows)
cargo install primage --locked
```

Prebuilt binaries for macOS, Linux and Windows are available from the
[latest GitHub release](https://github.com/imfing/primage/releases/latest).

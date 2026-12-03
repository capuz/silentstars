---
repo: "drom/simple-nwjs-app"
name: "simple-nwjs-app"
description: ":package: Simple NWJS APP builder"
readmeQualityOk: true
url: "https://github.com/drom/simple-nwjs-app"
language: "Shell"
languages: ["Shell", "JavaScript"]
languagePcts: [45, 42]
topics: ["nwjs", "nodejs", "javascript"]
stars: 5
forks: 2
openIssues: 7
closedIssues: 9
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2016-01-12T06:26:24Z"
lastCommitAt: "2026-12-03T02:54:41Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "legacy_hero"]
healthScore: 66
undervaluedScore: 41
maintainers: ["drom"]
openGraphImageUrl: "https://opengraph.githubassets.com/4670b08c135f488e4fe2787492c18d57246525d2411384b57ed1a747ac69c7f1/drom/simple-nwjs-app"
---

# simple nw app builder

The BASH script `build.sh` that builds simple JS APP `src/` with [nwjs](http://nwjs.io) for Linux/Mac/Windows desktops.

## Run Linux/MacOS

  * Put your NWJS APP into the `src/` folder.
  * Download & run script
```bash
wget https://raw.githubusercontent.com/drom/simple-nwjs-app/master/build.sh -O build.sh
bash build.sh --name myapp --version v1.2.3
```
  * Grab builds from the `build/` folder.

## Platforms

`linux-x64`, `linux-arm64`, `win-x64`, `osx-x64`, `osx-arm64`.

Build a subset by overriding the platform lists (empty = skip):

```bash
LINUX=linux-arm64 WIN= OSX= bash build.sh --name myapp --version v1.2.3
```

Downloaded NW.js archives are cached in `cache/` and verified against the
official `SHASUMS256.txt` of the selected NW.js version; failed downloads and
checksum mismatches abort the build and are not cached.

## Options

### -n, --name

App name

### -v, --version

App version

### -w, --nwversion

NWJS version (default `v0.121.0`)

### -p, --prefix

NWJS prefix

  * sdk-
  * ""

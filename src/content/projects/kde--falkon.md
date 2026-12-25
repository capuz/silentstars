---
repo: "KDE/falkon"
name: "falkon"
description: "Cross-platform Qt-based web browser"
readmeQualityOk: true
url: "https://github.com/KDE/falkon"
homepage: "https://invent.kde.org/network/falkon"
language: "C++"
languages: ["C++"]
languagePcts: [93]
stars: 495
forks: 79
openIssues: 0
closedIssues: 0
watchers: 27
contributors: 129
recentReleases: 0
createdAt: "2017-08-24T07:22:31Z"
lastCommitAt: "2026-12-23T17:21:57Z"
status: "thriving"
tags: ["legacy_hero", "funded"]
healthScore: 78
undervaluedScore: 34
maintainers: ["paveloom", "heirecka", "Kyuyrii"]
openGraphImageUrl: "https://opengraph.githubassets.com/15ab9ce3c5ad9aab3b83b25de23f47aa92d5a3b90614a4bead119d6f05a066f9/KDE/falkon"
fundingLinks: ["GITHUB:https://github.com/KDE", "CUSTOM:https://kde.org/community/donations/"]
---

# Falkon

Falkon is a KDE web browser. It uses QtWebEngine rendering engine.

## Downloads

Falkon downloads are available from [homepage](https://www.falkon.org/download/).

## Building

```sh
mkdir build && cd build
cmake ..
make && make install
```

### Install to custom prefix

When installing Falkon to custom prefix, you may need to adjust `XDG_DATA_DIRS` environment variable.

```sh
# Build
cmake -DCMAKE_INSTALL_PREFIX=$HOME/falkon

# Run
export XDG_DATA_DIRS="$HOME/falkon/share:$XDG_DATA_DIRS"
$HOME/falkon/bin/falkon
```

## Contributing

Want to contribute? Great!

[KDE Community Wiki](https://community.kde.org/Get_Involved)

Code review is done on [Phabricator](https://community.kde.org/Infrastructure/Phabricator). When sending patches, add Falkon project (`#Falkon`) as a reviewer.

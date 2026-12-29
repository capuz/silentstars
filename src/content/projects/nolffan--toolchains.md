---
repo: "nolffan/toolchains"
name: "toolchains"
description: "Legacy compiler toolchains, for building byte-accurate NOLF games."
readmeQualityOk: true
url: "https://github.com/nolffan/toolchains"
homepage: "https://nolffan.github.io/"
language: "C"
languages: ["C"]
languagePcts: [82]
topics: ["directmusic", "icl", "msvc", "dxsdk"]
stars: 9
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-10-11T07:40:42Z"
lastCommitAt: "2026-12-29T17:10:22Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 77
undervaluedScore: 43
maintainers: ["nolffan"]
openGraphImageUrl: "https://opengraph.githubassets.com/e057dca2a00782c274189129174a19fb1ddbb19283d14a63d85b2c0b0c1c5943/nolffan/toolchains"
---

# toolchain/ -- the compilers (not in the repository)

The build runs the original 2000-era Windows compilers under Wine, inside
the build container. They are not redistributable, so this directory is
gitignored except for this file, `fetch.sh`, `msi.py` and `is3.py`, which assemble it
from public copies of the original media:

```sh
make toolchain                          # every tree, in the build container
make shell  # then: bash toolchain/fetch.sh icl-4.0      (just one tree)
            #       bash toolchain/fetch.sh --force ...  (rebuild a tree)
```

Each download is checked against a pinned SHA-256, and each finished tree
against a digest of every file in it, so the result is byte-for-byte the
toolchain this source was matched with. A tree that is already present and
verified is left alone. The downloads (about 7 GB) are kept in
`toolchain/downloads/`, so a rerun fetches nothing; delete that directory
once the trees are built if you want the space back. `make` checks that the
four compiler executables exist before it starts.

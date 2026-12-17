---
repo: "elainable/elc"
name: "elc"
description: "A C-like language that compiles to plain C99"
readmeQualityOk: true
url: "https://github.com/elainable/elc"
language: "C"
languages: ["C"]
languagePcts: [99]
topics: ["compile-to-c", "elc", "programming-language"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-08T03:58:02Z"
lastCommitAt: "2026-12-17T05:30:56Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 39
maintainers: ["yaeju1205"]
openGraphImageUrl: "https://opengraph.githubassets.com/acf011b2c1e01598f21b351063c4392411c470c6c1279e8b63baeb2238a86df9/elainable/elc"
---

# elc

A C-like language that compiles to plain C99. The compiler is written in elc.

## Build

```
make                          # build/elcc (compiler), build/elcs (language server)
make test                     # elc_tests/
make units                    # build again as a .c and .h per #header, check it
sudo make install             # elcc, elcs, the prelude and the library in /usr/local
sudo make install-lib         # only the library: no compiler is built
make install PREFIX=~/.local  # no sudo; ~/.local/bin in PATH
make uninstall                # same PREFIX
```

Needs make and tcc, else cc (`make CC=gcc` to choose). `make install` needs only a C compiler. `build/elcc.c` is the seed: commit it with the sources.

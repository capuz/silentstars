---
repo: "hexratcc/rat"
name: "rat"
description: "Handmade compiler suite with performance and hackability in mind"
readmeQualityOk: true
url: "https://github.com/hexratcc/rat"
language: "C++"
languages: ["C++"]
languagePcts: [90]
topics: ["sea-of-nodes", "compiler", "compile-time", "c99", "optimizer"]
stars: 64
forks: 3
openIssues: 0
closedIssues: 11
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-06-14T23:11:19Z"
lastCommitAt: "2026-12-26T23:44:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 36
maintainers: ["hexratcc"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1269603069/0cf0d9a2-8be2-44f5-b461-ef8610bd24f7"
---

## rat compiler suite [](https://github.com/hexratcc/rat/actions/workflows/test_ubuntu_latest.yml)

rat is a simple, [handmade](https://handmade.network/manifesto), and *relatively* minimal compiler suite (including a [C99 frontend](https://github.com/hexratcc/rat/blob/HEAD/src/compiler/), a simple [linker](https://github.com/hexratcc/rat/blob/HEAD/src/linker/), and a [Sea of Nodes](https://en.wikipedia.org/wiki/Sea_of_nodes) [backend](https://github.com/hexratcc/rat/blob/HEAD/src/backend/)).

- [Documentation](https://github.com/hexratcc/rat/blob/HEAD/docs/README.md)
- [VS Code extension](https://marketplace.visualstudio.com/items?itemName=hexratcc.rat-syntax-highlighting)

### features
- **fast compiles:** `ratcc -O1` compiles `sqlite3.c` 23x faster than `clang -O1`
- **fast code:** within 10% of `gcc -O1` and 25% of `clang -O1` in `make bench`
- **debuggable:** DWARF 5, tested with gdb at `-O0` and `-O1`
- **drop-in:** gcc-style driver, builds sqlite, zlib, lz4 and wren
- **small:** rat is small, readable and easy to hack on

### running
```shell
$ make
$ make test
$ make bench
```

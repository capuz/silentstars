---
repo: "GMOD/bgzf-filehandle"
name: "bgzf-filehandle"
description: "Nodejs filehandle for reading bgzip+.gzi compressed files"
readmeQualityOk: true
url: "https://github.com/GMOD/bgzf-filehandle"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [75]
stars: 8
forks: 5
openIssues: 1
closedIssues: 12
watchers: 11
contributors: 15
recentReleases: 7
createdAt: "2018-08-14T23:45:03Z"
lastCommitAt: "2026-12-28T16:13:24Z"
lastReleaseAt: "2026-12-26T01:41:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "community_watch", "release_machine", "fork_magnet"]
healthScore: 94
undervaluedScore: 79
maintainers: ["cmdcolin", "YashAnand69"]
openGraphImageUrl: "https://opengraph.githubassets.com/95087f1c293cad9d4bcfb6f68acad8fbd869daa3bcaf9dcc04662ec7c3797d6c/GMOD/bgzf-filehandle"
---

# @gmod/bgzf-filehandle

Reads and decompresses [BGZF](http://www.htslib.org/doc/bgzip.html) files, the
block-gzipped format that `bgzip` writes and that BAM and tabix files use.
[@gmod/bam](https://github.com/GMOD/bam-js),
[@gmod/tabix](https://github.com/GMOD/tabix-js) and
[@gmod/indexedfasta](https://github.com/GMOD/indexedfasta-js) build on it.

| you have                            | use                                   |
| ----------------------------------- | ------------------------------------- |
| a bgzip file and its `.gzi` index   | [`BgzfFilehandle`](#bgzffilehandle)   |
| a whole BGZF or gzip file in memory | [`unzip`](#unzip)                     |
| a chunk from a BAM or tabix index   | [`unzipChunkSlice`](#unzipchunkslice) |

It decompresses with [libdeflate](https://github.com/ebiggers/libdeflate),
compiled to WebAssembly and inlined in the JavaScript, so there is no `.wasm`
file to serve. On this repo's fixtures it runs 2-3x faster than pako
([benchmarks](https://github.com/GMOD/bgzf-filehandle/blob/HEAD/docs/optimizations.md)).

## Install

```sh
npm install @gmod/bgzf-filehandle generic-filehandle2
```

---
repo: "folknor/pbfhogg"
name: "pbfhogg"
description: "Rust library and CLI for reading, writing, and merging OpenStreetMap PBF with parallel decoding and write support"
readmeQualityOk: true
url: "https://github.com/folknor/pbfhogg"
homepage: "https://folknor.github.io/pbfhogg/"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["command-line-tool", "gis", "openstreetmap", "osm", "osm-pbf", "parser", "pbf", "protobuf", "rust", "libosmium"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 3
createdAt: "2026-02-23T07:09:38Z"
lastCommitAt: "2026-12-26T09:34:29Z"
lastReleaseAt: "2026-12-14T19:26:31Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 80
maintainers: ["folknor", "KnorpelSenf"]
openGraphImageUrl: "https://opengraph.githubassets.com/fa8fa9bba7c92f8674354b78fc9ebe77865be549714859e26ed1ba88cae2852d/folknor/pbfhogg"
---

Rust library and CLI for reading, writing, and transforming OpenStreetMap PBF files. **The full planet (87 GB, 11.6B elements) processes on a 32 GB machine - every command, bounded memory, no compromises.**

Unix only. Developed and tested on Linux, untested elsewhere.

Built with LLMs. See [LLM.md](https://github.com/folknor/pbfhogg/blob/HEAD/LLM.md).

## Features

- **Read** `.osm.pbf` files sequentially, in parallel (`par_map_reduce`), or with a 3-stage pipelined decoder
- **Write** valid `.osm.pbf` files with `HeaderBuilder`, `BlockBuilder`, and `PbfWriter` - dense node packing, delta encoding, configurable compression (none, zlib, zstd)
- **Blob passthrough** for copying unmodified blobs during merge/cat - kernel-space copy eliminates userspace buffer overhead
- **Blob indexdata** - embeds element type + ID range + spatial bbox in BlobHeader for O(1) blob classification without decompression
- **Blob tag index** - per-blob tag key metadata enables skipping decompression of blobs that provably lack required tag keys
- **O_DIRECT I/O** - optional `linux-direct-io` feature bypasses the page cache for planet-scale reads and writes
- **io_uring writes** - optional `linux-io-uring`…

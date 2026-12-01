---
repo: "JuliaIO/CodecLz4.jl"
name: "CodecLz4.jl"
description: "Transcoding codecs for compression and decompression with LZ4"
readmeQualityOk: true
url: "https://github.com/JuliaIO/CodecLz4.jl"
homepage: "https://juliaio.github.io/CodecLz4.jl/"
language: "Julia"
languages: ["Julia"]
languagePcts: [100]
stars: 11
forks: 10
openIssues: 1
closedIssues: 16
watchers: 13
contributors: 50
recentReleases: 0
createdAt: "2018-01-24T00:18:39Z"
lastCommitAt: "2026-12-01T21:46:28Z"
lastReleaseAt: "2024-07-02T22:41:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "community_watch", "fork_magnet"]
healthScore: 85
undervaluedScore: 57
maintainers: ["quinnj", "nhz2"]
openGraphImageUrl: "https://opengraph.githubassets.com/58f30bc21c4ef4e02aaac5552f04cc3d36df27c14a9fa9681f25b9da894a3916/JuliaIO/CodecLz4.jl"
---

# CodecLz4

Provides transcoding codecs for compression and decompression with LZ4. Source: [LZ4](https://github.com/lz4/lz4)
The compression algorithm is similar to the compression available through [Blosc.jl](https://github.com/stevengj/Blosc.jl), but uses the LZ4 Frame format.

For non-streaming use, where the whole input is already in memory, consider
[ChunkCodecLibLz4](https://github.com/JuliaIO/ChunkCodecs.jl/tree/main/LibLz4) instead.
It is designed for compressing and decompressing whole arrays in the LZ4 frame and block formats.

Non-streaming functions for single raw LZ4 blocks are also included here via `lz4_compress`, `lz4_hc_compress`, and `lz4_decompress`.

A raw LZ4 block is not the LZ4 frame format, so these functions cannot read or write `.lz4` files or data from
`LZ4FrameCompressor`, and vice versa.

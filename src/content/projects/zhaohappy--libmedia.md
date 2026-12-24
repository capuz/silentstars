---
repo: "zhaohappy/libmedia"
name: "libmedia"
description: "A high-performance media library implemented in TypeScript, supporting WebCodecs and Wasm."
originalDescription: "一个 TypeScript  实现的高性能媒体库，支持 WebCodecs 和 Wasm。 A high-performance media library implemented in TypeScript, support WebCodecs and Wasm."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/zhaohappy/libmedia"
homepage: "https://zhaohappy.github.io/libmedia/docs"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [87]
topics: ["av1", "dash", "decoder", "flv", "m3u8", "mpegts", "player", "webassembly", "encoder", "mux"]
stars: 408
forks: 71
openIssues: 1
closedIssues: 49
watchers: 9
contributors: 13
recentReleases: 0
createdAt: "2024-04-04T10:12:51Z"
lastCommitAt: "2026-12-24T12:36:22Z"
lastReleaseAt: "2025-11-20T15:15:51Z"
status: "thriving"
tags: []
healthScore: 97
undervaluedScore: 39
maintainers: ["zhaohappy", "boyardnicolas", "qw0er"]
openGraphImageUrl: "https://opengraph.githubassets.com/0c2f099da19a897017af455d94544e6dab0ee6b8cd79093b47004bc4d64f6580/zhaohappy/libmedia"
discussionCount: 9
---

libmedia
======
Chinese | [English](https://github.com/zhaohappy/libmedia/blob/HEAD/README_en.md) | [Docs](https://zhaohappy.github.io/libmedia/docs)

 [](https://github.com/zhaohappy/cheap)   [](https://www.npmjs.com/settings/libmedia/packages)

### Introduction
 
libmedia is a utility library for processing multimedia content (such as audio, video, and subtitles) on the Web platform.

libmedia has a TypeScript module and a WebAssembly module, and its design philosophy centers on the TypeScript module. We implement the muxing and demuxing layer of audio and video in the TypeScript module, so asynchronous IO can be used to handle streams from any source. This allows the whole system to run in environments without SharedArrayBuffer and without Workers.

The decoding and encoding modules are placed in the WebAssembly module. These modules can be compiled from FFmpeg's libavcodec module, and each decoder and encoder is compiled into a separate wasm module to solve the problem of overly large build artifacts. When in use, you only need to load the modules you need. The codec modules can also use WebCodecs.

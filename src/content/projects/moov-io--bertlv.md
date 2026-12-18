---
repo: "moov-io/bertlv"
name: "bertlv"
description: "A Go Package for Parsing and Building BER-TLV Data Structures"
readmeQualityOk: true
url: "https://github.com/moov-io/bertlv"
language: "Go"
languages: ["Go"]
languagePcts: [95]
stars: 6
forks: 2
openIssues: 2
closedIssues: 2
watchers: 3
contributors: 9
recentReleases: 2
createdAt: "2024-10-27T18:58:18Z"
lastCommitAt: "2026-12-18T22:20:09Z"
lastReleaseAt: "2026-12-10T15:35:59Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 87
undervaluedScore: 57
maintainers: ["adamdecaf", "renovate[bot]", "wadearnold"]
openGraphImageUrl: "https://opengraph.githubassets.com/18a970a9f3988f083713eedfc723673853129d5a8ef1cfa03eefdb3f99fd39bf/moov-io/bertlv"
---

# bertlv

`bertlv` is a Golang package that provides encoding and decoding for BER-TLV (Basic Encoding Rules for Tag-Length-Value) structures. BER-TLV is widely used in financial and card-related data communication, particularly in EMV chip card applications.

## Features

- Encode and decode BER-TLV data structures.
- Unmarshal BER-TLV data into Go structs
- Support for both simple and composite TLV tags.
- Easy pretty-printing of decoded TLV structures for debugging and analysis.
- Selective copying of TLV data by tag names.

## Installation

This module requires **Go 1.23.1 or later**.

```sh
go get github.com/moov-io/bertlv
```

The tag mapping API (`BuildTagMap`, `FindFirst`, `Find`, `GetTagMapStats`) is available in v0.2.0 and later versions.

## Usage

The example below encodes a File Control Information (FCI) Template, decodes it, and looks up a nested tag by path. See `ExampleEncode` in [example_test.go](https://github.com/moov-io/bertlv/blob/HEAD/example_test.go).

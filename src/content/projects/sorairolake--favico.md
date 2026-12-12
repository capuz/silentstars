---
repo: "sorairolake/favico"
name: "favico"
description: "A command-line utility for creating favicons"
readmeQualityOk: true
url: "https://github.com/sorairolake/favico"
homepage: "https://sorairolake.github.io/favico/"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["cli", "command-line", "command-line-tool", "favicon", "favicon-generator", "favicons", "generator", "rust", "rust-lang", "terminal"]
stars: 13
forks: 1
openIssues: 1
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2024-03-26T03:20:37Z"
lastCommitAt: "2026-12-12T18:51:13Z"
lastReleaseAt: "2025-01-09T02:45:34Z"
status: "thriving"
tags: []
healthScore: 79
undervaluedScore: 58
maintainers: ["sorairolake", "dependabot[bot]", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/adbb339e02129f09405b035039f32e186ebe4d57d747a97439153d572f51f937/sorairolake/favico"
discussionCount: 1
---

# favico

**favico** is a command-line utility for creating favicons.

## Installation

### From source

```sh
cargo install favico
```

### From binaries

The [release page] contains pre-built binaries for Linux, macOS and Windows.

### How to build

Please see [BUILD.adoc].

## Usage

### Basic usage

```sh
favico input.png
```

The following files will be generated in the current directory:

```text
.
├── android-chrome-192x192.png
├── android-chrome-512x512.png
├── apple-touch-icon.png
├── favicon-16x16.png
├── favicon-32x32.png
├── favicon.ico
└── site.webmanifest
```

### Generate shell completion

`--generate-completion` option generates shell completions to standard output.

The following shells are supported:

- `bash`
- `elvish`
- `fish`
- `nushell`
- `powershell`
- `zsh`

Example:

```sh
favico --generate-completion bash > favico.bash
```

## Command-line options

Please see the following:

- [`favico(1)`]

## Source code

The upstream repository is available at
<https://github.com/sorairolake/favico.git>.

## Changelog

Please see [CHANGELOG.adoc].

## Contributing

Please see [CONTRIBUTING.adoc].

## Home page

<https://sorairolake.github.io/favico/>

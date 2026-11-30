---
repo: "sorairolake/hf"
name: "hf"
description: "Cross-platform hidden file library and utility"
readmeQualityOk: true
url: "https://github.com/sorairolake/hf"
homepage: "https://sorairolake.github.io/hf/"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["cli", "rust", "command-line", "command-line-tool", "dotfiles", "rust-lang", "rust-library", "terminal", "tool"]
stars: 33
forks: 2
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2022-05-26T19:47:05Z"
lastCommitAt: "2026-11-30T19:33:36Z"
lastReleaseAt: "2024-08-04T10:42:15Z"
status: "thriving"
tags: []
healthScore: 89
undervaluedScore: 56
maintainers: ["sorairolake", "dependabot[bot]", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4e670f2fc1282eb744a547475c5c230bc33508f70962f4c76068c59a4f4387d0/sorairolake/hf"
discussionCount: 1
---

# hf

**hf** is a cross-platform hidden file library and utility.

This crate supports both Unix and Windows. On Unix, hidden files and
directories are files and directories that starts with a dot character (`.`).
On Windows, hidden files and directories are files and directories with the
hidden file attribute. This crate provides operations related to hidden files
and directories, such as making files and directories invisible and visible.

## Installation

### From source

```sh
cargo install hf
```

### Via a package manager

### From binaries

The [release page] contains pre-built binaries for Linux, macOS and Windows.

### How to build

Please see [BUILD.adoc].

## Usage

### Make files invisible

Don't actually hide anything, just show what would be done:

```sh
hf hide -n data.txt
```

Actually hide files:

```sh
hf hide -f data.txt
```

### Make hidden files visible

Don't actually show anything, just show what would be done:

```sh
hf show -n .data.txt
```

Actually show hidden files:

```sh
hf show -f .data.txt
```

### Generate shell completion

`completion` subcommand generates shell completions to standard output.

The following shells are supported:

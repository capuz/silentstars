---
repo: "rust-lang/ci-mirrors"
name: "ci-mirrors"
description: "Upload files to Rust's CI mirrors"
readmeQualityOk: true
url: "https://github.com/rust-lang/ci-mirrors"
homepage: "https://ci-mirrors.rust-lang.org"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 10
forks: 23
openIssues: 0
closedIssues: 0
watchers: 7
contributors: 24
recentReleases: 0
createdAt: "2025-04-05T13:30:58Z"
lastCommitAt: "2026-12-25T03:55:16Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 85
undervaluedScore: 76
maintainers: ["jieyouxu", "Kobzol", "marcoieni"]
openGraphImageUrl: "https://opengraph.githubassets.com/c8b249b091f31fbc877c1430221633592fc567c6c19a907bb597c8c7812d1b90/rust-lang/ci-mirrors"
---

# ci-mirrors tooling

This repository contains the tooling to manage the contents of
[ci-mirrors.rust-lang.org](https://ci-mirrors.rust-lang.org).

The contents of this repository are licensed under either the MIT or the Apache
2.0 license, at your option.

> **Warning**
>
>
> ci-mirrors is designed to be used by repositories managed by the Rust project
> only. We provide no guarantees for third parties.

## Uploading new files

To upload a new file to ci-mirrors, open a new PR adding a new entry to one of
the TOML files in the `files/` directory. Each entry has the following schema:

* **`name`**: the name the file will have on ci-mirrors. It's possible to use
  slashes to define an hierarchy, for example prefixing the name of the file
  with the repository that uses it.

* **`source`**: the HTTPS URL of the original file to mirror. The tooling will
  download the file from there automatically, so make sure no user interaction
  nor JavaScript is required to start the download. Redirects are followed.

* **`sha256`**: the SHA256 of the file to mirror. The upload will fail if the
  mirrored file doesn't match the hash.

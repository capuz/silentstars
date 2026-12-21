---
repo: "punnerud/rattle-macos"
name: "rattle-macos"
description: "Rattle ported to native arm64 macOS (Apple Silicon), work in progress. Fork of anthropics/rattle."
readmeQualityOk: true
url: "https://github.com/punnerud/rattle-macos"
language: "Rust"
languages: ["Rust"]
languagePcts: [83]
stars: 17
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 5
createdAt: "2026-12-18T20:22:51Z"
lastCommitAt: "2026-12-21T11:01:38Z"
lastReleaseAt: "2026-12-20T10:45:52Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 48
maintainers: ["punnerud", "KunPang1"]
openGraphImageUrl: "https://opengraph.githubassets.com/9e9b52062bc34c8755cbd473fd2f1521a8f9b48a1d2eb9aa50381aa8fefdfb9b/punnerud/rattle-macos"
---

# Rattle for macOS

This is the **macOS port of [Anthropic’s Rattle](https://github.com/anthropics/rattle)** for Apple Silicon (M1 and newer).

Rattle is a Rust-like language that lets you state what a function should do and prove that it does it.
On a Mac, you can build a program, check its proofs and run it natively. The compiler can even rebuild itself byte for byte.

## Try it on your Mac

You’ll need macOS 13 or later, Xcode Command Line Tools and Python 3.
From the root of this checkout, install the compiler and standard library with

```sh
rattle/tools/release/install.sh --tag rattle-native-aarch64-macos-2026-12-20 --prefix ~/.local
```

The installer checks the release checksums and removes the macOS quarantine attribute.

**[Build your first program](https://github.com/punnerud/rattle-macos/blob/HEAD/rattle/tools/release/GETTING-STARTED.md)** · [Release notes](https://github.com/punnerud/rattle-macos/releases/tag/rattle-native-aarch64-macos-2026-12-20) · [How the port works](https://github.com/punnerud/rattle-macos/blob/HEAD/rattle/docs/ARM64-MACOS.md)

---
repo: "witty-terminal/witty"
name: "witty"
description: "A translated fork of Ghostty in V"
readmeQualityOk: true
url: "https://github.com/witty-terminal/witty"
homepage: "https://witty-terminal.github.io/witty/"
language: "V"
languages: ["V", "C++"]
languagePcts: [43, 20]
stars: 13
forks: 3
openIssues: 7
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 4
createdAt: "2026-02-07T23:08:17Z"
lastCommitAt: "2026-12-16T14:43:11Z"
lastReleaseAt: "2026-12-10T11:58:36Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 62
undervaluedScore: 61
maintainers: ["medvednikov"]
openGraphImageUrl: "https://opengraph.githubassets.com/832e1ebfc1d351105a4560d7772225af9e015ce235b24a096f6da2d37681ccf8/witty-terminal/witty"
---

A translated fork of Ghostty

`Copyright (c) 2024 Mitchell Hashimoto, Ghostty contributors`

## Building on Linux

Witty uses V UI for its Linux desktop interface. Install `make` and the Linux dependencies from CI, and build V from an upstream source checkout. [V compiler setup](https://github.com/witty-terminal/witty/blob/HEAD/.github/scripts/install-v.sh) · [Linux dependencies](https://github.com/witty-terminal/witty/blob/HEAD/.github/workflows/ci.yml)

From the Witty repository root, patch and rebuild V before building Witty. This fixes generated C errors such as `unknown type name '_fn_ptr_...'`.

```sh
make patch-v && make
```

Set `V=/path/to/v/v` on both commands to use a V source checkout outside your `PATH`. Run `make patch-v` again after updating or resetting that checkout.

The build fetches a pinned upstream V UI revision and builds its native libraries before compiling Witty. It includes the bundled glslang shader compiler. The `libslang-devel` package provides the separate S-Lang library.

For a source-only check, run `make check`. To call the build driver directly, run the following command.

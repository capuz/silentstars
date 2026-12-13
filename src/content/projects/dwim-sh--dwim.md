---
repo: "dwim-sh/dwim"
name: "dwim"
description: "dwim is a coding agent you control. Local by default, cloud on demand."
readmeQualityOk: true
url: "https://github.com/dwim-sh/dwim"
homepage: "https://dwim.sh"
language: "Rust"
languages: ["Rust"]
languagePcts: [81]
topics: ["coding-agent", "ai-agent", "cli", "metal", "qwen3", "vulkan", "ai-coding-assistant", "inkling2"]
stars: 56
forks: 4
openIssues: 19
closedIssues: 18
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-09-15T15:41:56Z"
lastCommitAt: "2026-12-13T19:00:19Z"
lastReleaseAt: "2026-11-07T09:42:21Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 88
undervaluedScore: 39
maintainers: ["penberg", "osmanorhan"]
openGraphImageUrl: "https://opengraph.githubassets.com/759f92895d4f65b618814e07fc8a8ada3331707cdf2c66e5896814975c44b17c/dwim-sh/dwim"
---

# dwim

*Do what I mean.*

**A coding agent you control.**

The harness and local inference engine, in one Rust program. Local by
default — no API key and nothing leaves your machine. Cloud on demand to
run inference via provider when you need it.

> **Note**
>
> dwim runs shell commands on your machine as part of its work, so please
> run it in a secure environment such as a sandbox, and keep the code you
> ask it to work on committed or backed up.

## Installation

To install the latest release:

```console
curl -fsSL https://dwim.sh/install.sh | sh
```

To install the latest development version:

```console
cargo install --git https://github.com/dwim-sh/dwim
```

Or, from a checkout, with the manual page:

```console
make install                     # in ~/.local
make install PREFIX=/usr/local   # system-wide, which may need sudo
```

Either way, the model (17.6 GB) is downloaded on first use into your
Hugging Face cache, where `hf download` and other tools would put it, and
used from there if one of them already did. `dwim --download` fetches it
ahead of time.

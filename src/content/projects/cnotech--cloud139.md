---
repo: "Cnotech/cloud139"
name: "cloud139"
description: "Unofficial CLI and Rust crate for China Mobile Cloud Disk / Unofficial China Mobile Cloud Disk command-line interface and Rust crate"
originalDescription: "Unofficial cli and rust crate for China Mobile Cloud Disk / 非官方中国移动云盘命令行接口和铁锈板条箱"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Cnotech/cloud139"
homepage: "https://crates.io/crates/cloud139"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
topics: ["139", "china-mobile", "yun139"]
stars: 38
forks: 6
openIssues: 0
closedIssues: 12
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-03-05T14:50:34Z"
lastCommitAt: "2026-12-29T11:29:33Z"
lastReleaseAt: "2026-04-25T07:40:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 53
maintainers: ["Cnotech"]
openGraphImageUrl: "https://opengraph.githubassets.com/92a58c9bcf1a00adcf7f4d6c9156fdbccfeb9e38b06925918b8d07cbee35223f/Cnotech/cloud139"
---

# cloud139

Unofficial command-line client and Rust crate for China Mobile Cloud Disk. The CLI is designed as a replacement for the official client, supporting interactive mode and command-line mode.

## Quick Start

### Installation

#### Install via Cargo

```sh
cargo install cloud139-cli
cloud139 --version
```

#### Install from a prebuilt binary

Download the archive for your platform from [GitHub Releases](https://github.com/Cnotech/cloud139/releases), extract it, and add the directory containing the executable to `PATH`.

#### Build from source

Run the following command in the repository root:

```sh
cargo build -r
```

### Interactive Mode (Recommended)

Run the following command to enter interactive mode, which supports keyboard and mouse operation:

```sh
cloud139
```

Server and client can run separately; see [Interactive Mode](https://github.com/Cnotech/cloud139/blob/main/docs/cli.md#interactive) for details.

### Command-Line Mode

For single operations or automation scripts, use command-line mode:

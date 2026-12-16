---
repo: "carlosperate/arm-none-eabi-gcc-action"
name: "arm-none-eabi-gcc-action"
description: "GitHub Action to set-up the `arm-none-eabi-gcc` GNU Arm Embedded Toolchain."
readmeQualityOk: true
url: "https://github.com/carlosperate/arm-none-eabi-gcc-action"
homepage: "https://github.com/marketplace/actions/arm-none-eabi-gcc-gnu-arm-embedded-toolchain"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["github-actions", "gcc", "arm-gcc", "gcc-arm-toolchain", "arm-none-eabi-gcc", "gcc-cross-compiler"]
stars: 152
forks: 30
openIssues: 4
closedIssues: 26
watchers: 3
contributors: 10
recentReleases: 0
createdAt: "2021-10-17T16:08:04Z"
lastCommitAt: "2026-12-16T14:46:07Z"
lastReleaseAt: "2022-12-29T00:50:31Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 87
undervaluedScore: 37
maintainers: ["carlosperate", "dependabot[bot]", "TimurRahimov"]
openGraphImageUrl: "https://opengraph.githubassets.com/80073340cfd55b4fe55ae895f266affbe01fc00e5a16a56ab9cec73f891d8d17/carlosperate/arm-none-eabi-gcc-action"
---

# GitHub Action: Arm GNU Toolchain <br> (arm-none-eabi-gcc)

GitHub Action (compatible with Linux x86_64 and aarch64, macOS x86_64
and arm64, and Windows x86_64 platforms) to download, check, set up,
and cache the `arm-none-eabi-gcc` compiler toolchain.

## Usage

Simplest way to use this action is with the default options, which uses the
the latest `arm-none-eabi-gcc` release:

```yaml
steps:
- uses: carlosperate/arm-none-eabi-gcc-action@v1
- run: arm-none-eabi-gcc --version
```

You can also specify a version (a list can be found in the
[Available releases](#available-releases) section):

```yaml
steps:
- name: Install Arm GNU Toolchain (arm-none-eabi-gcc)
  uses: carlosperate/arm-none-eabi-gcc-action@v1
  with:
    release: '16.2.Rel1' # <-- The compiler release to use
```

More information can be found in the [Advanced Options](#advanced-options)
section.

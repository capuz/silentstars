---
repo: "cyruscook/cloudcover"
name: "cloudcover"
description: "Automatic IAM policy generator through static analysis of IaC"
readmeQualityOk: true
url: "https://github.com/cyruscook/cloudcover"
homepage: "https://cyruscook.github.io/cloudcover/"
language: "Rust"
languages: ["Rust", "Go"]
languagePcts: [52, 22]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-07-03T16:28:49Z"
lastCommitAt: "2026-12-22T12:41:46Z"
lastReleaseAt: "2026-09-22T18:44:24Z"
status: "thriving"
tags: []
healthScore: 87
undervaluedScore: 51
maintainers: ["cyruscook", "github-actions[bot]", "cloudcover-workflow-app[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d01b187d11a63758005eaf5df09ec43a55cb25d7f0dfe360616d128f2e5de4a0/cyruscook/cloudcover"
---

# CloudCover

CloudCover analyzes supported cloud SDK calls and Terraform provider entrypoints to generate AWS IAM policy templates.

Terraform analysis uses local configuration and bundled provider mappings without running a plan or apply. Review resource placeholders, conditional requirements and downstream coverage diagnostics before using the output; it does not prove the exact permissions needed for a particular plan.

## Installation

Install the command with [Homebrew](https://brew.sh/) on macOS or Linux:

```sh
brew install cyruscook/tap/cloudcover
```

Alternatively, install with [cargo-binstall](https://github.com/cargo-bins/cargo-binstall#installation):

```sh
cargo binstall cloudcover-cli
```

## Usage: Terraform

Terraform analysis requires an initialized root module with
`.terraform.lock.hcl`. Roots that call child modules also require
`.terraform/modules/modules.json`; Terraform normally omits this manifest when
there are no module calls:

```sh
cloudcover policy --language terraform ./path/to/root-module
```

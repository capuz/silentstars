---
repo: "udondan/cfn-teleport"
name: "cfn-teleport"
description: "A command-line tool for managing CloudFormation resources across and within stacks."
readmeQualityOk: true
url: "https://github.com/udondan/cfn-teleport"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["aws", "cloudformation", "migration", "aws-cloudformation", "cli", "homebrew", "infrastructure-as-code", "refactoring", "rust"]
stars: 101
forks: 2
openIssues: 5
closedIssues: 28
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2023-03-03T12:42:08Z"
lastCommitAt: "2026-12-19T16:37:10Z"
lastReleaseAt: "2023-07-21T05:53:24Z"
status: "thriving"
tags: ["funded"]
healthScore: 97
undervaluedScore: 45
maintainers: ["renovate[bot]", "udondan"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/609128469/fe26b62c-2efa-474d-81aa-01257aede1a2"
fundingLinks: ["GITHUB:https://github.com/udondan"]
---

> **Note**
>
> Unofficial community project. Not affiliated with, endorsed or authorized by Amazon Web Services (AWS).

A command-line tool for managing CloudFormation resources across and within stacks.

**Features:**

- **Move resources between stacks** - Transfer resources from one CloudFormation stack to another
- **Rename resources within a stack** - Change logical IDs of resources in the same stack
- **Automatic reference updates** - All CloudFormation references (`Ref`, `Fn::GetAtt`, `Fn::Sub`, `DependsOn`, etc.) are automatically updated

## Installation

On MacOS and Linux you can install via [Homebrew](https://brew.sh/):

```bash
brew install udondan/software/cfn-teleport
```

On Arch Linux you can install from [AUR](https://aur.archlinux.org/packages/cfn-teleport-bin), e.g.:

```bash
yay -S cfn-teleport-bin
```

On Windows you can install via [Chocolatey](https://community.chocolatey.org/packages/cfn-teleport):

```powershell
choco install cfn-teleport
```

Pre-compiled binaries for various operating systems and architectures are [available for download][latest].

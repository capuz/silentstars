---
repo: "ne-app-open/nekrnl"
name: "nekrnl"
description: "Main-line development of the NeANT PDK Kernel by Ne.app (https://go.ne-app.eu/neant)"
readmeQualityOk: true
url: "https://github.com/ne-app-open/nekrnl"
homepage: "https://go.ne-app.eu/neant"
language: "C++"
languages: ["C++"]
languagePcts: [84]
topics: ["cpp", "operating-systems", "docs", "tools", "hybrid-kernel", "efi", "desktop", "distribution", "commercial", "bcsa"]
stars: 23
forks: 10
openIssues: 0
closedIssues: 14
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2025-03-23T13:15:41Z"
lastCommitAt: "2026-12-01T21:45:40Z"
lastReleaseAt: "2025-08-16T17:57:23Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 99
undervaluedScore: 70
maintainers: ["amlel-el-mahrouss"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/953477827/2e089276-bf37-4f16-8bc4-12ab11f39e2f"
fundingLinks: ["GITHUB:https://github.com/amlel-el-mahrouss"]
discussionCount: 6
---

# Ne.app Kernel 🏗️

> **Note**
>
> On Windows, you will need to use the setup link at:
> `curl -fsSL http://setup.nekernel.org`.
> Or `curl -fsSL http://install.nekernel.org` on POSIX platforms.

The Modular Operating System Kernel for NeAnt.

## Getting Started

### **Requirements**

- [MinGW](https://www.mingw-w64.org/)
- [Clang](https://clang.llvm.org/)
- [NASM](https://nasm.us/)
- [NeBuild](https://github.com/ne-app-open/bld)
- CoreUtils
- [Git](https://git-scm.com/)
- [NCC](https://github.com/ne-app-open/ncc)

### **Building & Running**

Please fork, and clone the repository. Then follow those steps:

```sh
git clone -j8 https://github.com/ne-app-open/krnl.git
cd krnl
./scripts/setup_x64_project.sh
./scripts/modules_ahci_x64.sh
./scripts/debug_ahci_x64.sh   # For debug generic AHCI target (QEMU, UDF)
```

---

## User Group

Join Ne.app's [User Group](https://discord.gg/uD76Qweght) to and chat with users, contributors, and staff.

## Documentation

The [Documentation](https://docs.src.nekernel.org/) is available, alongside with primers and wiki entries.

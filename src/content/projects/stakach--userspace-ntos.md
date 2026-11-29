---
repo: "stakach/userspace-ntos"
name: "userspace-ntos"
description: "an attempt at building an NT compatible kernel completely in userspace on sel4"
readmeQualityOk: true
url: "https://github.com/stakach/userspace-ntos"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
stars: 5
forks: 1
openIssues: 56
closedIssues: 199
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-02T23:05:27Z"
lastCommitAt: "2026-11-29T12:23:53Z"
status: "thriving"
tags: ["solo_builder", "under_pressure"]
healthScore: 96
undervaluedScore: 55
maintainers: ["stakach"]
openGraphImageUrl: "https://opengraph.githubassets.com/17a8debbf79e9c05aa13b34077e1697f1eb7b7790d134d135785fa69cc68948c/stakach/userspace-ntos"
---

# userspace-ntos

`userspace-ntos` reimplements the Windows NT kernel personality in Rust user-space services on the [rust-micro](https://github.com/stakach/rust-micro) seL4 microkernel. Focused crates implement NT object, process, memory, I/O, registry, and graphics contracts. The matching source-built `ntdll.dll` connects hosted applications to those services.

The hosted filesystem comes from a [pinned LiberNT AMD64 installed release](https://github.com/stakach/userspace-ntos/blob/HEAD/rust-micro/vendor/libernt/manifest.txt). Image generation verifies the downloaded archive and disk image, preserves LiberNT's released drivers including `acpi.sys`, and stages this repository's `ntdll.dll` at `Windows/system32/ntdll.dll`. The published release binaries are not edited. The build verifies that our DLL covers every named export of the pinned LiberNT DLL, and compiles the release's own api-set contract table (read from its `ntdll.dll`) into ours; live API behavior still requires boot validation.

## Build and run

Clone with the pinned kernel submodule, then build and run the desktop image:

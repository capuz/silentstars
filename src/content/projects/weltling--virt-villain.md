---
repo: "weltling/virt-villain"
name: "virt-villain"
description: "Battle test virtio device models"
readmeQualityOk: true
url: "https://github.com/weltling/virt-villain"
language: "C"
languages: ["C", "Python"]
languagePcts: [74, 26]
topics: ["c", "cloud-hypervisor", "fuzzing", "hypervisor", "kvm", "qemu", "security", "testing", "virtio", "vmm"]
stars: 9
forks: 5
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 7
recentReleases: 0
createdAt: "2026-05-01T11:51:35Z"
lastCommitAt: "2026-12-18T09:49:42Z"
lastReleaseAt: "2026-07-22T19:26:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 85
undervaluedScore: 56
maintainers: ["weltling", "keiichiw", "tpressure"]
openGraphImageUrl: "https://opengraph.githubassets.com/570c944d706d84326a665c79ad96611165682c93e0a47ed7694289a4489190c0/weltling/virt-villain"
---

# Virt Villain

Virt Villain combines the Virtio, MSHV and TLFS test suites with Rig. Rig provides shared guest libraries, host orchestration and kernel profiles.

## Entry points

The first argument selects a suite. Entry points work from any directory.

```sh
./run virtio --vmm /usr/bin/qemu-system-x86_64 B0001
./run-fuzz virtio fuzz --vmm /path/to/vmm
./run-perf virtio --vmm /path/to/vmm
./build-kernel mshv --source /path/to/linux
```

Use `--help` before a suite name to list available suites or after it for suite options.

## Build

`make` builds all suites with the system C compiler. Use `make virtio`, `make mshv` or `make tlfs` to build one suite. Each suite writes to its own directory under `target`. Set `CC=musl-gcc` to use musl.

`make virtio-fuzz` and `make virtio-perf` build the additional Virtio guests. `make virtio-kernel` and `make mshv-kernel MSHV_SOURCE=/path/to/linux` build guest kernels. `make selftest`, `make lint` and `make clean` apply to all components. `make help` lists the component targets.

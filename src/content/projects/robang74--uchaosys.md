---
repo: "robang74/uchaosys"
name: "uchaosys"
description: "uChaos minimal Linux system (2MB) running by a size-reduced musl-glib static qemu (2.6MB) and CPU/RAM jittering randomness init of Linux CRNG for a faster and safer boot (0.1s)."
readmeQualityOk: true
url: "https://github.com/robang74/uchaosys"
language: "C"
languages: ["C"]
languagePcts: [83]
stars: 15
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-03-18T22:04:46Z"
lastCommitAt: "2026-12-18T05:44:29Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 56
maintainers: ["robang74"]
openGraphImageUrl: "https://opengraph.githubassets.com/c97ad7e5f47f90e31433b934be00a75f007cec119a4f15aad8bbd0744b5a0dac/robang74/uchaosys"
---

## μChaoSys

- &nbsp;Click on the button to know how to &nbsp;[](https://github.com/sponsors/robang74)&nbsp; this project and get in touch with me.

- **`(c)`** 2026 – Roberto A. Foglietta &lt;roberto.foglietta@gmail.com&gt;, CC BY-NC-ND 4.0

### Index

[Presentation](#%CE%BCchaos-minimal-linux-qemu-bootable-system) &middot; [Abstract](#Abstract) &middot; [Configuration](#Configuration) &middot; [Quick Start](#quick-start) &middot; [Information](https://github.com/robang74/uchaosys/blob/HEAD/Information) &middot; [Components](https://github.com/robang74/uchaosys/blob/HEAD/Components) &middot; [Micro Qemu](#hacked-%CE%BC-qemu) &middot; [Musl Build](#building-system) &middot; [License](#License)

---

### First start

```sh
# sudo apt install git build-essential make cmake \
# gcc g++ nasm meson flex pkg-config libglib2.0-dev \
# bison python3-venv python3-pip libelf-dev \
# libslirp-dev zlib1g-dev

git clone https://github.com/robang74/uchaosys.git
cd uchaosys && make sources buildall runqemu
# To exit from inside the VM: qq + enter
```

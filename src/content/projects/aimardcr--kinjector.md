---
repo: "aimardcr/KInjector"
name: "KInjector"
description: "A kernel-assisted shared-library injector for Android. Loads any .so into a target process without ptrace, in-process dlopen, or visible traces in /proc/<pid>/maps."
readmeQualityOk: true
url: "https://github.com/aimardcr/KInjector"
language: "C"
languages: ["C"]
languagePcts: [92]
topics: ["android", "anti-detection", "arm64", "frida", "gki", "injection", "kernel-module", "ptrace-free"]
stars: 197
forks: 59
openIssues: 0
closedIssues: 0
watchers: 4
contributors: 1
recentReleases: 0
createdAt: "2026-05-30T20:21:09Z"
lastCommitAt: "2026-12-13T18:14:50Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 13
maintainers: ["aimardcr"]
openGraphImageUrl: "https://opengraph.githubassets.com/354daef70751455ce872a5ab5a13dd7768b0d45418c7192f6bea57c00b609a9d/aimardcr/KInjector"
---

# KInjector (formerly akane-injector)

A kernel-assisted, tracelessly-resumable shared-library injector for Android.
Loads any `.so` into a target process without `ptrace`, `dlopen` from inside,
or visible artifacts in `/proc/<pid>/maps`.

## Components

- **`module/`**: `kinjector.ko`, the kernel module. Exposes `/dev/kinjector` and
  four ioctl bands: memory (alloc / read / write / protect in a target's mm),
  maps (per-VMA naming for disguise, plus `HIDE_FROM_MEMORY` to mask perms to
  `---p` and block non-root `/proc/<pid>/{mem,smaps,pagemap}` +
  `process_vm_readv/writev` + `mincore`),
  hide (paths / modules / ports), and task_work (queue a `task_work_add` to
  redirect a target thread).
- **`injector/controller/`**: `kinjector`, the host-side CLI. Drives the
  kernel module to map the runtime + payload into the target, patches the
  payload's GOT, and hijacks a thread via task_work to enter the bootstrap.
- **`injector/runtime/`**: `libkinjector-runtime.so`, loaded into the target
  alongside every payload.

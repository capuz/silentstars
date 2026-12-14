---
repo: "eunomia-bpf/ebpfos"
name: "ebpfos"
description: "Compile Linux into eBPF and make it a dynamically composable operating system"
readmeQualityOk: true
url: "https://github.com/eunomia-bpf/ebpfos"
language: "Python"
languages: ["Python", "Makefile", "C++"]
languagePcts: [35, 27, 20]
stars: 399
forks: 21
openIssues: 2
closedIssues: 1
watchers: 2
contributors: 6
recentReleases: 1
createdAt: "2026-12-01T12:22:42Z"
lastCommitAt: "2026-12-14T09:03:21Z"
lastReleaseAt: "2026-12-01T17:55:04Z"
status: "newborn"
tags: ["solo_builder", "funded"]
healthScore: 78
undervaluedScore: 21
maintainers: ["yunwei37", "weekendfish", "fengqiaoqu"]
openGraphImageUrl: "https://opengraph.githubassets.com/4783dce8c85daefd9cf6421a3bff5a530d582235adc2c021ec79fc87376566bb/eunomia-bpf/ebpfos"
fundingLinks: ["GITHUB:https://github.com/yunwei37", "GITHUB:https://github.com/Officeyutong"]
---

# eBPFOS

**Turning all of Linux into dynamically composable eBPF components: the running kernel replaces any function for one service at a time.**

Linux runs every service on a machine over one kernel image.
A kernel change reaches every process, so a change that speeds up one workload and slows another is taken or refused for the whole machine, and code differs per process only at extension points prepared in advance.
eBPFOS compiles Linux's own C source into eBPF components that the kernel's verifier checks, and lets the running kernel publish a new version of any component for one machine, process tree, cgroup or object while everything else keeps its version.

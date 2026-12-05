---
repo: "flitai-io/gpuworks"
name: "gpuworks"
description: "A ~45 MB MaaS platform: one cluster across public and private clouds, on any mix of accelerators."
readmeQualityOk: true
url: "https://github.com/flitai-io/gpuworks"
language: "Go"
languages: ["Go"]
languagePcts: [74]
stars: 333
forks: 92
openIssues: 17
closedIssues: 8
watchers: 4
contributors: 19
recentReleases: 5
createdAt: "2026-10-22T22:17:35Z"
lastCommitAt: "2026-12-05T12:22:35Z"
lastReleaseAt: "2026-11-26T13:11:54Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 84
undervaluedScore: 26
maintainers: ["AlanJager", "MatheMatrix"]
openGraphImageUrl: "https://opengraph.githubassets.com/b42d49d6617073d977c9bad217d9450dc5afc7dd59b7fd2afc0b4c66ecf66ee2/flitai-io/gpuworks"
---

English | <a href="README.zh-CN.md">简体中文</a>

GPUWorks is an ultra-lightweight GPU management and Model-as-a-Service (MaaS) platform. The whole control plane, web
UI included, is a 40 MB download. Join your own GPU servers, rented cloud instances or containers, or a Mac
with one command, pick a model, and GPUWorks estimates the memory it needs, picks the GPUs, starts vLLM, SGLang or any
engine an inference template defines (Strata, ninfer, …), and serves it behind one OpenAI-compatible endpoint.
NVIDIA, AMD Instinct and Ryzen AI Max, Huawei Ascend, T-Head PPU, Hygon DCU and Apple Silicon run side by side in the
same cluster.

The pool of capacity is the core: bare-metal servers, public cloud instances, private cloud VMs, and existing
Kubernetes and Slurm clusters. On top of it, GPUWorks serves models now and will run fine-tuning and training jobs
on the same accelerators.

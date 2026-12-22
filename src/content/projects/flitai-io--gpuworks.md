---
repo: "flitai-io/gpuworks"
name: "gpuworks"
description: "A ~45 MB MaaS platform: one cluster across public and private clouds, on any mix of accelerators."
readmeQualityOk: true
url: "https://github.com/flitai-io/gpuworks"
language: "Go"
languages: ["Go"]
languagePcts: [77]
stars: 477
forks: 122
openIssues: 39
closedIssues: 16
watchers: 4
contributors: 26
recentReleases: 6
createdAt: "2026-10-22T22:17:35Z"
lastCommitAt: "2026-12-22T12:54:30Z"
lastReleaseAt: "2026-12-20T15:52:01Z"
status: "thriving"
tags: ["needs_contributors", "release_machine"]
healthScore: 84
undervaluedScore: 25
maintainers: ["AlanJager", "MatheMatrix", "liningone"]
openGraphImageUrl: "https://opengraph.githubassets.com/6c294c446da9e515b71492537ba538953aaefc697135a01b3df467cba63e0463/flitai-io/gpuworks"
---

English | <a href="README.zh-CN.md">简体中文</a>

GPUWorks is an ultra-lightweight GPU management and Model-as-a-Service (MaaS) platform. The whole control plane, web
UI included, is a 40 MB download. Join your own GPU servers, rented cloud instances or containers, or a Mac
with one command, pick a model, and GPUWorks estimates the memory it needs, picks the GPUs, starts vLLM, SGLang, or any
other engine defined by an inference template, and serves it behind one OpenAI-compatible endpoint.
NVIDIA, AMD Instinct and Ryzen AI Max, Huawei Ascend, T-Head PPU, Hygon DCU, Kunlunxin, MetaX, Moore Threads,
Iluvatar CoreX, and Apple Silicon run side by side in the same cluster.

The pool of capacity is the core: bare-metal servers, public cloud instances, private cloud VMs, and existing
Kubernetes and Slurm clusters. On top of it, GPUWorks serves models now and will run fine-tuning and training jobs
on the same accelerators.

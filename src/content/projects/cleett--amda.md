---
repo: "cleett/amda"
name: "amda"
description: "CUDA-compatible AMD GPU computing stack in pure Rust. Zero-ROCm, zero external dependencies"
readmeQualityOk: true
url: "https://github.com/cleett/amda"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["amd", "cuda", "rocm", "rust"]
stars: 280
forks: 20
openIssues: 6
closedIssues: 16
watchers: 3
contributors: 6
recentReleases: 3
createdAt: "2026-11-20T05:19:26Z"
lastCommitAt: "2026-12-21T14:44:32Z"
lastReleaseAt: "2026-12-21T00:41:04Z"
status: "newborn"
tags: ["solo_builder", "funded"]
healthScore: 93
undervaluedScore: 29
maintainers: ["cleett", "OSguard", "l33tm4st3r"]
openGraphImageUrl: "https://opengraph.githubassets.com/e2e3df63195b87fdf30cae0ff69ec3b0d4198af1cc078027226f52469673f96c/cleett/amda"
fundingLinks: ["GITHUB:https://github.com/cleett"]
discussionCount: 1
---

# AMDA

Run unmodified NVIDIA CUDA binaries on AMD GPUs without ROCm, `nvcc`, or external Rust crates.

## What it is

AMDA is a clean-room GPU runtime and compiler written in `std`-only Rust. Point `LD_LIBRARY_PATH` at it (or wrap a command with `amda-run`) and unmodified CUDA, cuBLAS, cuBLASLt, NCCL, and NVML binaries talk straight to the Linux kernel through `/dev/kfd`, 64-byte HSA AQL queues, and xGMI or PCIe peer mappings.

You don't need a 10 to 25 GB `/opt/rocm` install. The standalone core runtime is `13.86 MiB` as a tarball (`amda-core-linux-x86_64.tar.gz`) or `7.21 MiB` as a Debian/Ubuntu `.deb`, with `42` pre-compiled multi-SKU AMDGPU HSACO modules embedded inside. Existing `sm_61` through `sm_90` CUDA binaries and upstream wheels (`PyTorch 2.16` `cu130`, `Triton 3.9`, `vLLM 0.35` V1, `llama.cpp`, and custom `.cu`/PTX apps) run without recompilation against drop-in `libcuda.so.1`, `libcudart.so.12`/`.13`, `libcublas.so.12`/`.13`, `libcublasLt.so.12`/`.13`, `libnccl.so.2`, `libnvrtc.so.12`/`.13`, `libcurand.so.10`, `libcudnn.so.9`, and `libnvidia-ml.so.1` shims.

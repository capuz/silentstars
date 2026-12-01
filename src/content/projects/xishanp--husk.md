---
repo: "xishanp/Husk"
name: "Husk"
description: "Runs a glibc Linux userspace directly as the app process itself on Android with normal app permissions, without root, without unlocking the bootloader, and without virtualization. Zero syscall interception at runtime; performance close to native."
originalDescription: "在无 root、不解 BL、无虚拟化的 Android 普通应用权限下，让 glibc Linux 用户态作为 app 进程本身直接跑在内核上。运行时零 syscall 拦截，性能接近原生。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/xishanp/Husk"
language: "Rust"
languages: ["Rust"]
languagePcts: [86]
topics: ["android", "glibc", "linux", "native-runtime", "no-root", "rust", "aarch64", "runtime"]
stars: 16
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-22T09:38:52Z"
lastCommitAt: "2026-12-01T09:02:07Z"
lastReleaseAt: "2026-11-25T12:41:23Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 48
maintainers: ["xishanp", "sjszero"]
openGraphImageUrl: "https://opengraph.githubassets.com/c17f8e4f0f919b5fcdaea3f0075fc1fae2a78c1a680a4124c831509f6c03bacb/xishanp/Husk"
---

Runs a glibc Linux userspace directly on the Android kernel. It does not use a PRoot tracer, and it is not a second virtual machine.

---

## Contents

- [Prerequisites](#跑起来的前提)
- [Overview](#概览)
- [Installation and Startup](#安装与启动)
- [Usage Modes](#运行方式)
- [How It Works](#工作原理)
- [Building from Source](#从源码构建)
- [Runtime Capabilities](#运行能力)
- [Hardware Interfaces](#硬件接口)
- [Deliverables](#交付内容)
- [Repository Structure](#仓库结构)
- [Performance Benchmarks](#性能基准)
- [Current Status](#当前状态)
- [Known Limitations](#已知限制)
- [FAQ](#常见问题)
- [Documentation](#文档)
- [Contributing](#参与贡献)
- [License](#许可)
- [Acknowledgements](#致谢)

## Prerequisites

> **Important**
>
> The following three conditions are hard requirements. If any one is missing, it will not run. Other conditions only affect feature completeness.

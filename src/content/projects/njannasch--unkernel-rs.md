---
repo: "NJannasch/unkernel-rs"
name: "unkernel-rs"
description: "Embeddable Linux micro-VM sandbox for AI agents, Python & Rust — zero Docker, zero KVM, zero root (Wasmtime + unkernel)"
readmeQualityOk: true
url: "https://github.com/NJannasch/unkernel-rs"
homepage: "https://njannasch.dev/blog/sandboxing-ai-agents-without-docker-or-kvm/"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["linux", "rust", "sandbox", "unkernel", "wasmtime", "webassembly", "agent-sandbox", "ai-agents", "cli", "code-execution"]
stars: 36
forks: 6
openIssues: 1
closedIssues: 2
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-28T22:08:46Z"
lastCommitAt: "2026-12-29T17:04:25Z"
lastReleaseAt: "2026-12-02T20:10:23Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 93
undervaluedScore: 46
maintainers: ["MatiasHiltunen", "NJannasch", "conao3"]
openGraphImageUrl: "https://opengraph.githubassets.com/7812920115e72e844ca94481d6d5d38125ce7e5b92e0625f1d7a679a7197171d/NJannasch/unkernel-rs"
---

# unkernel-rs

**Embeddable Linux 7.x micro-VMs for Python, Rust, CLI, and AI Agents (MCP)** — hosting [`pithings/unkernel`](https://github.com/pithings/unkernel) directly on **`wasmtime`** across **Linux, macOS, and Windows** with **zero Docker, zero KVM, zero WSL2, zero Node.js, and zero root**.

Boot a disposable Linux VM in **~185 ms** (**~51 MiB RAM**), mount your repo in draft mode (`:cow`), pull Docker images without a daemon, wrap untrusted MCP servers, or freeze the entire guest OS before `.env` leaves disk.

Engineering write-ups: [Linux VM in `pip install`](https://njannasch.dev/blog/linux-vm-in-pip-install-unkernel-rs/) · [Quickstart Snippet](https://njannasch.dev/snippets/unkernel-rs-quickstart/) · [Linux AI Agent Sandboxing Guide](https://njannasch.dev/guides/sandboxing-ai-agents-linux/).

### Install

```bash
# Python (Linux x86_64/aarch64, macOS arm64, Windows x64 — Python 3.9+)
pip install unkernel-rs

# Rust CLI & library
cargo install unkernel-rs
cargo add unkernel-rs
```

---

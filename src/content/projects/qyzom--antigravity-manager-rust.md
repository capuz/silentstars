---
repo: "Qyzom/Antigravity-Manager-Rust"
name: "Antigravity-Manager-Rust"
description: "Ultra-lightweight, zero-telemetry Antigravity Manager & API gateway (OpenAI & Claude protocols). Connect AI coding tools like Roo Code, Claude Code, Cline, Codex & Cursor with quota tracking. Pure Rust + Slint."
readmeQualityOk: true
url: "https://github.com/Qyzom/Antigravity-Manager-Rust"
language: "Rust"
languages: ["Rust", "Slint"]
languagePcts: [73, 20]
topics: ["ai-proxy", "antigravity", "claude-code", "gemini-api", "openai-api", "rust", "slint", "account-manager", "antigravity-ai", "antigravity-ide"]
stars: 6
forks: 2
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 4
recentReleases: 10
createdAt: "2026-11-02T18:35:32Z"
lastCommitAt: "2026-12-28T07:58:40Z"
lastReleaseAt: "2026-11-25T10:24:27Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 66
maintainers: ["Qyzom"]
openGraphImageUrl: "https://opengraph.githubassets.com/7499271d9c9ab428a0269ed2c6f3c50732569f4ab6a0b33139f5368faf0a4dcc/Qyzom/Antigravity-Manager-Rust"
discussionCount: 1
---

# Antigravity-Manager-Rust (AMR)

Standalone, zero-invasion, anti-detect AI API gateway & multi-account quota balancer in pure Rust for Linux, Windows, macOS (`x86_64` & `ARM64`), and Docker (`amr-server`).

---

## Overview

**Antigravity-Manager-Rust (AMR)** is a standalone, ultra-lightweight, anti-detect AI API gateway and multi-account quota balancer written from the ground up in pure Rust (`Axum 0.8` + `Tokio` + `wreq` BoringSSL + native `Slint 1.9` GUI):

- **Zero-Invasion & Autonomous:** Requires no IDE installation and never inspects, accesses, or modifies external Antigravity files, credentials, databases, or processes. By intentional design there is no IDE account switcher.
- **Precision Anti-Detect Emulator:** Built around faithful 1-to-1 Antigravity `2.38.0` Hub protocol emulation — BoringSSL TLS/HTTP2 fingerprinting, FNV-1a session affinity, `thoughtSignature` preservation, markdown-safe prompt sanitization, per-account concurrency & pacing, and smart 503/429 backoff without endpoint flapping.

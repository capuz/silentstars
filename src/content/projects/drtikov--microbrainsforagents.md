---
repo: "drtikov/microbrainsforagents"
name: "microbrainsforagents"
description: "Deterministic sub-2ms safety gate, tool router & runtime hypervisor (pure stdlib + Rust/WASM) for AI coding agents (Claude Code, Codex, MCP), robotics & NVIDIA Isaac (GPU CBF, nvblox ESDF, ROS 2, Unitree, per-env AoI), and 12 high-consequence domains. Features IFC tainting, transactional VFS & regression replay."
readmeQualityOk: true
url: "https://github.com/drtikov/microbrainsforagents"
language: "Python"
languages: ["Python"]
languagePcts: [89]
topics: ["ai-agents", "conformal-prediction", "edge-ai", "llm-orchestration", "micro-transformer", "mixture-of-experts", "numpy", "opencl", "vector-symbolic-architecture", "zero-gpu"]
stars: 57
forks: 8
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-11-17T21:09:58Z"
lastCommitAt: "2026-12-10T18:42:18Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 37
maintainers: ["drtikov", "kruzif-x"]
openGraphImageUrl: "https://opengraph.githubassets.com/6a4c2ec89a642a456d1351f92bbaaef9777dc0bdacc32e5e0ce90900e878c11e/drtikov/microbrainsforagents"
discussionCount: 3
---

# Aetheris Microbrains

**Aetheris Microbrains** is a deterministic pre-flight policy engine and cache-aware tool router for autonomous LLM coding agents (**sub-millisecond warm in-process policy evaluation; workload-dependent end-to-end latency** across large AST diffs, daemon transport, and cold-spawn hooks) (**Claude Code**, **Grok Build**, **Devin**, **Cline**, **MiniMax Code**, **Ouroboros**, **Prime Agent**, **ZCode**, **Google Antigravity**, **Codex**, **OpenClaw**, **OpenCode**, **Kilo Code**, **Pi**, **OMP (Oh My Pi)**, **Qoder**, **Qwen Code**, **Hermes Agent**, **DeepSeek Harness**, **SWE-agent**, **OpenHands**).

It sits directly in front of tool execution and shell invocation. By analyzing diffs via polyglot AST and structural scanners (Python, JS/TS, Go, Rust, SQL, Terraform, Dockerfile), checking supply-chain deferred execution targets, and tokenizing shell commands via wrapper-aware inspection before execution, it intercepts syntax errors, destructive commands, and secret exfiltration locally on CPU—saving expensive multi-turn error recovery loops and prompt tokens.

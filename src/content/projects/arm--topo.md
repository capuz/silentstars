---
repo: "arm/topo"
name: "topo"
description: "Discover, configure, and deploy containerised software to Arm hardware over SSH"
readmeQualityOk: true
url: "https://github.com/arm/topo"
language: "Go"
languages: ["Go"]
languagePcts: [98]
stars: 54
forks: 9
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 18
recentReleases: 0
createdAt: "2026-02-06T11:56:15Z"
lastCommitAt: "2026-12-16T15:45:21Z"
lastReleaseAt: "2026-04-29T15:18:36Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 43
maintainers: ["awphi", "muchzill4", "yejseo01"]
openGraphImageUrl: "https://opengraph.githubassets.com/d5eac099a31212082a6f2d1e23d2e3d681cd09c47701bd773e6a70b88cbe1247/arm/topo"
---

# Topo

Discover, configure, and deploy containerised software to Arm hardware over SSH.

**Discover** - Point Topo at any Arm-based Linux device to discover [Topo Projects](https://github.com/arm/topo/blob/HEAD/docs/project-specification/README.md) that showcase its capabilities.

```console
$ topo projects --target user@my-linux-device
...
✅ Topo llama.cpp WebUI Chat
  Clone:
    topo clone https://github.com/Arm-Examples/topo-llama-web-ui.git

  LLM chat application with Arm CPU inference provided by llama.cpp.
...
```

**Configure** - Topo Projects extend Docker Compose with additional metadata, allowing Topo to configure Projects for your use case.

```console
$ topo clone https://github.com/Arm-Examples/topo-llama-web-ui.git
...
── Configure project ───────────────────────────────────────
   1/4 MODEL

       GGUF repository; defaults to Qwen3-30B-A3B-Instruct-2507 (MoE).
       Example: "bartowski/Qwen_Qwen3-30B-A3B-Instruct-2507-GGUF"
       References:
         services.llama-server.build.args.MODEL: "${MODEL:-bartowski/Qwen_Qwen3-30B-A3B-Instruct-2507-GGUF}"

   > microsoft/Phi-3-mini-4k-instruct-gguf
```

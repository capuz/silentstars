---
repo: "mithraeums/hako-code"
name: "hako-code"
description: "A standalone terminal agent in a single C file. Model agnostic (14 providers + local hako), skill-driven, tool permission gated. No node, no python."
readmeQualityOk: true
url: "https://github.com/mithraeums/hako-code"
homepage: "https://mithraeum.studio"
language: "C"
languages: ["C"]
languagePcts: [89]
topics: ["hako", "mithraeum", "agentic-ai", "ai-agent", "anthropic-claude", "c99", "claude-code-alternative", "cli", "coding-agent", "developer-tools"]
stars: 16
forks: 0
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-07T02:44:54Z"
lastCommitAt: "2026-12-27T07:45:22Z"
lastReleaseAt: "2026-07-06T04:41:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 93
undervaluedScore: 51
maintainers: ["zblauser"]
openGraphImageUrl: "https://opengraph.githubassets.com/a3c6a9e257c83a5fb08e4005bdfa2302963244806e249a5dab2aea0e5264b50d/mithraeums/hako-code"
fundingLinks: ["GITHUB:https://github.com/mithraeums", "GITHUB:https://github.com/zblauser"]
---

## Why this exists

Every serious coding agent ships a runtime with it. Hermes pulls Python 3.11, Node, `uv`,
ripgrep and ffmpeg; on Windows it downloads a portable Git too. Claude Code and its
neighbors want Node and npm. They are good tools; they are also a language ecosystem you
have to keep alive on every machine you want to think on.

hako is the same idea built the other way. One C file. It compiles with

```sh
gcc hako.c -o hako -lpthread
```

and the result is a **~900 KB binary (the browser UI inside) that links libc and nothing else**. It talks to fourteen
cloud providers when you want them, and to a 3B model on your own disk when you do not.
It runs on a laptop, on a FreeBSD box, on Windows, and in a 32-bit Linux emulator on an
iPhone: the same source, the same behavior.

---
repo: "vharness/veriDSH"
name: "veriDSH"
description: "Formally Verified DeepSeek Harness"
readmeQualityOk: true
url: "https://github.com/vharness/veriDSH"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
topics: ["agent", "agent-harness", "deepseek-harness", "deepseek-harness-plugin", "formal-verification"]
stars: 299
forks: 3
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 3
createdAt: "2026-12-17T07:39:41Z"
lastCommitAt: "2026-12-24T10:49:41Z"
lastReleaseAt: "2026-12-18T08:06:31Z"
status: "newborn"
tags: []
healthScore: 90
undervaluedScore: 26
maintainers: ["turtle1999", "Ddnirvana", "hharryz"]
openGraphImageUrl: "https://opengraph.githubassets.com/109daaee97a6ff22d622dc49ebb6630fe656bff568f10966df71d86d5cac6c2e/vharness/veriDSH"
---

# 

English | [中文](https://github.com/vharness/veriDSH/blob/HEAD/README.zh.md)

## News

**December 24, 2026** · veriDSH Desktop now supports macOS on Apple silicon! Download it from GitHub Releases and give it a try. Happy Christmas Eve!

## Why veriDSH?

You hit **Ctrl-C** halfway through a batch of tool calls. One file has already changed. Another call is waiting for permission. You give the agent new instructions. What happens when the old permission callback finally returns?

**veriDSH rejects the late approval.** It keeps the completed result and records a cancellation marker for the unfinished call. The next prompt contains both outcomes, so the model can see which work remains.

**veriDSH is 100% compatible with DeepSeek Harness** at the interface level. You can keep using the same terminal, Web UI, providers and plugins.

Inside the same process, **vHarness** runs as [WebAssembly](https://github.com/vharness/veriDSH/blob/HEAD/vendor/vharness-dist/sdk/dsh/wasm-manifest.json) and enforces three rules.

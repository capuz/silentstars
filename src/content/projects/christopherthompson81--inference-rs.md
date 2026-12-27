---
repo: "christopherthompson81/inference.rs"
name: "inference.rs"
description: "Fast, flexible model inference in Rust. Fork of mistral.rs."
readmeQualityOk: true
url: "https://github.com/christopherthompson81/inference.rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [79]
stars: 15
forks: 2
openIssues: 26
closedIssues: 262
watchers: 1
contributors: 99
recentReleases: 0
createdAt: "2026-09-25T03:38:58Z"
lastCommitAt: "2026-12-27T07:44:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 47
maintainers: ["christopherthompson81"]
openGraphImageUrl: "https://opengraph.githubassets.com/4421f42ba2eb87bf48b6762e685f06e0d5bb009a0f2191ca97f0e46c76e6cf1b/christopherthompson81/inference.rs"
discussionCount: 0
---

Serve it over OpenAI- and Anthropic-compatible HTTP, or embed it from Rust, Python, C# or C.</p>

---

inference.rs loads a model from a Hugging Face repo, a local directory or a GGUF file. It works out the architecture,
weight format and chat template itself, and runs on CUDA, Metal, Vulkan or the CPU. The same engine sits behind the
`inference` CLI, the HTTP server, the built-in web UI, the Rust SDK and a C ABI. The Python and C# packages are
bindings over that ABI, so every surface does the same things.

---
repo: "christopherthompson81/inference.rs"
name: "inference.rs"
description: "Fast, flexible model inference in Rust. Fork of mistral.rs."
readmeQualityOk: true
url: "https://github.com/christopherthompson81/inference.rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [77]
stars: 14
forks: 2
openIssues: 40
closedIssues: 102
watchers: 1
contributors: 99
recentReleases: 0
createdAt: "2026-09-25T03:38:58Z"
lastCommitAt: "2026-12-10T14:56:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 45
maintainers: ["christopherthompson81", "troed"]
openGraphImageUrl: "https://opengraph.githubassets.com/931687e599222ad1b3b38535b742d7be24d189bf225633903ac12988b0c2223b/christopherthompson81/inference.rs"
discussionCount: 0
---

Serve it over OpenAI- and Anthropic-compatible HTTP, or embed it from Rust, Python, C# or C.</p>

---

inference.rs loads a model from a Hugging Face repo, a local directory or a GGUF file. It works out the architecture,
weight format and chat template itself, and runs on CUDA, Metal, Vulkan or the CPU. The same engine sits behind the
`inference` CLI, the HTTP server, the built-in web UI, the Rust SDK and a C ABI. The Python and C# packages are
bindings over that ABI, so every surface does the same things.

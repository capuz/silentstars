---
repo: "KiaroSama/Numera-Gen-MCP"
name: "Numera-Gen-MCP"
description: "Native Rust MCP media router and local Studio for 45 image, video, audio, and 3D providers plus ComfyUI, gflow-cli, and Relay Fast."
readmeQualityOk: true
url: "https://github.com/KiaroSama/Numera-Gen-MCP"
homepage: "https://github.com/KiaroSama/Numera-Gen-MCP"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["comfyui", "gemini", "image-editing", "image-generation", "mcp", "mcp-server", "model-context-protocol", "omniroute", "openai", "rust"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-01T23:16:45Z"
lastCommitAt: "2026-12-26T23:45:13Z"
lastReleaseAt: "2026-12-25T00:06:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 57
maintainers: ["KiaroSama", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/35fbea47ff3d65ca67efb1756d4baa3d641d725c0a07c042fb18f5a60773e05b/KiaroSama/Numera-Gen-MCP"
---

**Numera Gen** is a pure-Rust AI media-generation router, local web studio, JSON CLI, and MCP
server shipped as a single signed binary per platform (`bin/Numera-Gen.exe` on Windows,
`bin/Numera-Gen` on Linux). It connects your MCP hosts to explicitly selected image, video, audio,
and 3D providers without replacing your host chat model, retrying paid requests, uploading hidden
files, or falling back to a different model.

## What changed in 2.6.0

- **Expanded generative model catalog (`1,664` unique routes):** added 497 documented non-deprecated models across 20 providers (`Google Gemini` 4 to 34, `Vertex` 6 to 17, `OpenAI` 12 to 23, `ElevenLabs` 4 to 11, `Suno` 2 to 7, `Together` 2 to 6, `Uncensored` 1 to 25, `Vidu` 2 to 15, `MiniMax` 3 to 15, `Qwen` 2 to 42, `Ideogram` 1 to 4, `Luma` 2 to 4, `Meta` 3 to 4, `xAI` 4 to 5, `Tripo` 1 to 12, `BFL` 8 to 13, `Runway` 1 to 91, `DeepInfra` 3 to 78, `Replicate` 1 to 147, and `OpenRouter` 106 to 112), loaded from split JSONL files under `native/router/catalog/`.

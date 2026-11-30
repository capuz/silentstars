---
repo: "sqwishai/ippon"
name: "ippon"
description: "Run decision models on your Mac, down to 51 ms text (14 ms cached), 39 ms audio, 179 ms image, 828 ms video on M5 Pro. No PyTorch or cloud API."
readmeQualityOk: true
url: "https://github.com/sqwishai/ippon"
homepage: "https://sqwish.ai/blog/ippon"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["ai-agents", "decision-models", "gguf", "inference", "llm", "local-ai", "local-inference", "macos", "mcp", "metal"]
stars: 64
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 10
recentReleases: 6
createdAt: "2026-11-24T22:18:56Z"
lastCommitAt: "2026-11-30T12:35:21Z"
lastReleaseAt: "2026-11-30T12:11:13Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 38
maintainers: ["harsh-sqwish", "dependabot[bot]", "freddifederica"]
openGraphImageUrl: "https://opengraph.githubassets.com/dbe897b25adb97b9cd5e30756c6de251959f05eb06d547a58081610afadc2679/sqwishai/ippon"
discussionCount: 0
---

Give your agent harness a System 1. Local decision models on your Mac's GPU, for text, images, audio and video.

- Down to 15 ms for 100 tokens of text, 39 ms audio, 179 ms image and 828 ms video on an M5 Pro
- 4x faster than the models' own code (up to 41x), 3.4x faster than llama.cpp (up to 24x), 55% faster
  than oMLX (up to 11x) and 34% faster than Ollama (up to 2x), on average over every model and workload we timed
- The same probabilities as the models' own code, where Ollama drifts up to 16x further
- 45% less memory than Ollama on average (up to 68% less)
- On the work agents do all day the lead grows, up to 19x faster than llama.cpp as a chat grows
- Works inside Claude Code, Codex, Cursor, OpenCode, Pi and Hermes, with an MCP server for the rest, and nothing
  leaves your Mac

### Try it with your agent

Paste the prompt below into Claude Code, Codex, Cursor, OpenCode, Pi or Hermes. Your agent installs ippon, picks the
decision model that fits what you want judged and your Mac, and shows it answering.

---
repo: "midagedev/tongs"
name: "tongs"
description: "A small coding-agent harness for the terminal, in Rust: a chat and a headless runner for any OpenAI-compatible endpoint, built for local model servers"
readmeQualityOk: true
url: "https://github.com/midagedev/tongs"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
topics: ["agent-harness", "ai-agent", "cli", "coding-agent", "llama-cpp", "llm", "local-llm", "mcp", "openai-compatible", "rust"]
stars: 7
forks: 1
openIssues: 8
closedIssues: 29
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-12-09T12:49:56Z"
lastCommitAt: "2026-12-27T07:18:11Z"
lastReleaseAt: "2026-12-25T14:14:44Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 60
maintainers: ["midagedev", "yulmucoffee"]
openGraphImageUrl: "https://opengraph.githubassets.com/53e9d26f6795c00da1d345f33e2d002f5f88de2cfa690f346af6b770b563b25c/midagedev/tongs"
---

# tongs

tongs is a small agent harness for the terminal, written in Rust: a chat and a headless runner that let a model read and
edit files, run commands and call MCP tools in a folder you choose. It is built for people who run their own model
server (`llama-server`, `bloomery-serve`, Strata), and it works with any OpenAI-compatible endpoint, local or hosted.

- **It is small.** One binary of 7.8 to 9.8 MB, no runtime to install, about 13 MB of memory while it waits for you, and
  a system text of 2,450 bytes. Your machine's memory is for the model ([below](#small)).
- **It shows what the server's cache kept.** After each turn the status line says how much of the prompt the server
  had kept (`99% warm`), and `tongs doctor` checks a server's usage counts, cache reuse and tool calls before your first session.
- **It asks first.** By default every write shows its line-numbered diff and every command shows itself before it
  runs, and an OS sandbox keeps a command's writes inside the work folder.
- **Hooks and skills.** Your own commands can run at eight points of a session, and a hook can never widen what a call
  may do.

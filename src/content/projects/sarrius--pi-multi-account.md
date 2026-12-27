---
repo: "Sarrius/pi-multi-account"
name: "pi-multi-account"
description: "Automatic multi-account failover & rotation for Pi Agent across Anthropic (Claude), OpenAI/ChatGPT Codex, and Qwen/Alibaba."
readmeQualityOk: true
url: "https://github.com/Sarrius/pi-multi-account"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
stars: 40
forks: 29
openIssues: 0
closedIssues: 48
watchers: 0
contributors: 16
recentReleases: 0
createdAt: "2026-06-10T05:18:11Z"
lastCommitAt: "2026-12-27T18:24:54Z"
lastReleaseAt: "2026-08-16T09:51:11Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 98
undervaluedScore: 48
maintainers: ["Sarrius", "Vatalion", "Gabrielgvl"]
openGraphImageUrl: "https://opengraph.githubassets.com/60dbccecb39096cfca8b5c7a40e7573292edaa813f6620981946911393e8b684/Sarrius/pi-multi-account"
discussionCount: 0
---

# pi-multi-account

Automatic multi-account failover & rotation for [Pi Agent](https://pi.dev/), across **Anthropic (Claude)**, **native OpenAI / ChatGPT and legacy Codex**, **Kimi For Coding**, **Cursor**, **Qwen / Alibaba**, and **Ollama**.

When the account you are using hits a quota or rate limit, `pi-multi-account` transparently switches to the next authenticated account/model and (optionally) resumes the interrupted task — so a long agent run does not die just because one account ran out of budget.

---
repo: "YinkaiYu/chat-in-dsh"
name: "chat-in-dsh"
description: "Use the DeepSeek web chat inside DeepSeek Harness | The authentic DeepSeek web chat inside DeepSeek Harness (DSH)."
originalDescription: "在 DeepSeek Harness 里使用 DeepSeek 网页版聊天 | The authentic DeepSeek web chat inside DeepSeek Harness (DSH)."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/YinkaiYu/chat-in-dsh"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
topics: ["ai-chat", "chat-demo", "chat-ui", "deepseek", "deepseek-chat", "deepseek-harness", "dsh", "dsh-plugin", "iframe", "llm"]
stars: 50
forks: 4
openIssues: 0
closedIssues: 12
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-18T15:28:22Z"
lastCommitAt: "2026-11-30T14:13:24Z"
lastReleaseAt: "2026-11-19T21:34:02Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 43
maintainers: ["YinkaiYu", "noreply"]
openGraphImageUrl: "https://opengraph.githubassets.com/b75e0859f708cf15922dba4ed47513a9b4480f31ca959dcd924e699e589271eb/YinkaiYu/chat-in-dsh"
---

## Why this is needed

On November 16, 2026, the DeepSeek App and web version began imposing usage limits, and many users switched to DeepSeek Harness as a result. These users need chat, writing, and Q&A, but DSH defaults to a developer-oriented setup: every conversation includes a built-in system prompt of several thousand characters plus tool injection, so the model becomes an obedient worker but loses the “spark” of the original web chat. The difference is especially noticeable when writing and chatting.

This plugin adds a standalone panel to DSH. The panel is the original DeepSeek web version itself: the official minimal system prompt, the official server-side tools, and the official interface. In this small space there is only DeepSeek, with no Harness. It is no longer constrained by tools, it no longer has usage limits (billed through the API), and there is no longer a regrettable thick barrier between you and it.

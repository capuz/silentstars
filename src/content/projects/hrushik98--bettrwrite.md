---
repo: "hrushik98/bettrWrite"
name: "bettrWrite"
description: "Fix grammars and typos and other errors with the help of AI"
readmeQualityOk: true
url: "https://github.com/hrushik98/bettrWrite"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
stars: 14
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-03-29T04:03:04Z"
lastCommitAt: "2026-12-26T10:30:03Z"
status: "thriving"
tags: []
healthScore: 90
undervaluedScore: 33
maintainers: ["hrushik98"]
openGraphImageUrl: "https://opengraph.githubassets.com/17a1c4ff814bf9159c093d3985216bf17f5a93d245ec29418b5ee2f84422da2d/hrushik98/bettrWrite"
---

# bettrWrite

A simple yet powerful tool that lets you process selected text using AI models by pressing configurable keyboard shortcuts. Send selected text to OpenAI's API, DeepSeek's API or a local Ollama instance, get the processed version back, and automatically replace the original text.

Ideal for grammar correction, summarization, translation, code explanation, and more!

## Features

-   **Configurable Shortcuts:** Define multiple keyboard shortcuts for different tasks (e.g., `Ctrl+E` for grammar, `Ctrl+S` for summary).
-   **Multiple Backends:** Supports **OpenAI API** (GPT-4o, etc.), **DeepSeek API** (`deepseek-flash`, etc.) and **local Ollama models** (Llama3, Mistral, etc.).
-   **Custom Prompts:** Assign a unique system prompt to each shortcut to tailor the AI's task.
-   **Works System-Wide:** Use it in any Linux application that allows text selection.
-   **Preserves Meaning (Optional):** Default prompt focuses on grammar correction without changing meaning, but you can customize prompts for any text transformation.
-   **Notifications:** Desktop notifications for operation status.
-   **Error Logging:** Logs errors to `~/bettrwrite_errors.log`.

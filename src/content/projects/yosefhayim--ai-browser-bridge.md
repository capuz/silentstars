---
repo: "YosefHayim/ai-browser-bridge"
name: "ai-browser-bridge"
description: "macOS CLI that drives ChatGPT, Gemini, Claude, and other web chats in Chrome, with sandboxed repo tools over MCP."
readmeQualityOk: true
url: "https://github.com/YosefHayim/ai-browser-bridge"
homepage: "https://www.npmjs.com/package/ai-browser-bridge"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["browser-automation", "chatgpt", "cli", "gemini", "macos", "model-context-protocol", "playwright", "typescript", "ai-agents", "claude"]
stars: 13
forks: 11
openIssues: 1
closedIssues: 169
watchers: 0
contributors: 4
recentReleases: 3
createdAt: "2026-06-24T00:07:35Z"
lastCommitAt: "2026-12-07T12:32:30Z"
lastReleaseAt: "2026-12-07T12:25:09Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 98
undervaluedScore: 71
maintainers: ["YosefHayim"]
openGraphImageUrl: "https://opengraph.githubassets.com/4651334f092f25fd8c7944a73c35dc24c4e03d7667c544df7d724f8c8a749109/YosefHayim/ai-browser-bridge"
---

# ai-browser-bridge

Drive the chat sites you are already signed in to, from the terminal. `bridge` runs ChatGPT, Claude, Gemini, Grok, Perplexity, DeepSeek, Duck.ai, Arena, Google Flow, and Claude Design in a Chrome profile it owns, and returns each reply as plain text or JSON.

## Requirements

- Node.js 24.11+
- Google Chrome 144+ (Firefox and Safari are not supported)

## Install

```bash
npm install -g ai-browser-bridge
bridge doctor
```

The first command starts Chrome with the profile at `~/.ai-browser-bridge/chrome-profile`. Sign in to each site there once. Later commands reuse that Chrome.

## Quick start

```bash
bridge ask "summarize this diff"                       # ChatGPT, open conversation
bridge ask --new --provider claude "review this plan"  # new Claude chat
bridge ask --conversation "bridge notes" "continue"    # by id or title
bridge ask --file ./notes.txt "read this file"
bridge conversations --fuzzy "bridge"
bridge thread "bridge notes"
```

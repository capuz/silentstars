---
repo: "sudoHG/AskKey"
name: "AskKey"
description: "Ask Key: the Mac key manager for AI agents. API keys stay encrypted on your Mac; Claude Code, Codex and Cursor find them over MCP, you approve each use, and the value goes only to the program, never to the AI. | Ask Key: a Mac key manager for AI. The AI can find keys itself, ordinary keys are allowed directly, sensitive keys need your approval, and each key goes only to the target program, so the AI never sees the plaintext."
originalDescription: "Ask Key: the Mac key manager for AI agents. API keys stay encrypted on your Mac; Claude Code, Codex and Cursor find them over MCP, you approve each use, and the value goes only to the program, never to the AI. | 请旨：给 AI 用的 Mac 密钥管家。AI 自己找得到密钥，普通密钥直接放行，敏感密钥由你审批，密钥只交给目标程序，AI 看不到明文。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/sudoHG/AskKey"
homepage: "https://askkey.sudohg.com"
language: "Swift"
languages: ["Swift"]
languagePcts: [91]
topics: ["ai-agents", "ai-security", "api-keys", "claude-code", "codex", "credential-manager", "cursor", "developer-tools", "dotenv", "keychain"]
stars: 11
forks: 2
openIssues: 2
closedIssues: 197
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-10-01T13:51:40Z"
lastCommitAt: "2026-12-07T14:02:47Z"
lastReleaseAt: "2026-12-03T04:31:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 62
maintainers: ["sudoHG"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1400079221/8cc0725e-aee9-447a-8dee-535040d47518"
discussionCount: 0
---

# Ask Key

**The Mac key manager for AI.** Your keys stay encrypted on your Mac, and AI agents use them only through Ask Key:

- **Find keys:** agents look up what they need in Ask Key's catalog, so you stop pointing the way.
- **Your rules:** everyday keys pass, sensitive ones wait for your approval, and some stay hidden.
- **Locked down:** a key goes only to the program that needs it; the agent never sees the value.

**[Download for Mac](https://github.com/sudoHG/AskKey/releases/latest/download/AskKey.dmg)** (free, notarized, Apple silicon, macOS 14 or later) · [Website](https://askkey.sudohg.com/)

> **Settings → Export Backup…** saves every credential to one encrypted file that only its recovery key opens. See [Backup](#backup).

## Why it exists

Coding agents need real secrets to deploy code, call APIs or log in to servers. The usual shortcuts are pasting a key into a chat, writing it into a prompt or leaving it in a `.env` file. Each of those hands plaintext to every tool, transcript and log that can read it, and you rarely see which agent used what.

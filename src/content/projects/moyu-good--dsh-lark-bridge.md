---
repo: "moyu-good/dsh-lark-bridge"
name: "dsh-lark-bridge"
description: "🕊️ Run a full DeepSeek Harness coding agent inside Feishu/Lark — native thinking process (CoT), interactive approval cards, live reactions, slash commands, WS long-connection. No public callback URL. (云鹊桥)"
readmeQualityOk: true
url: "https://github.com/moyu-good/dsh-lark-bridge"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [64, 35]
topics: ["ai", "bot", "chatbot", "coding-agent", "deepseek", "deepseek-harness", "feishu", "lark", "llm", "websocket"]
stars: 7
forks: 3
openIssues: 0
closedIssues: 6
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-08-14T02:45:49Z"
lastCommitAt: "2027-01-01T11:38:40Z"
lastReleaseAt: "2026-12-09T07:39:33Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 68
maintainers: ["moyu-good", "CHENJIAMIAN", "Side-Peng"]
openGraphImageUrl: "https://opengraph.githubassets.com/08661aedd1e03e6805a5e44cbf905f9295c8a5162711a2190015fb267b5558d3/moyu-good/dsh-lark-bridge"
discussionCount: 0
---

它跑在你自己机器上，动你的真实代码，思考过程全程可见。<br/>
  一条命令装好，扫码即用 —— 不需要公网地址，不需要服务器。

---

## 🤔 What it does

**Who it's for** — someone with one laptop, who works over Feishu, and wants an AI agent to touch their real files. No server, no ops, no public URL.

**What it replaces** — the loop of *open the IDE → describe the task → watch it edit → switch back to chat to report*. That loop becomes one sentence in Feishu.

**Why not another bridge** — most Feishu-agent bridges hand you a bot that answers messages. This hands you an agent with a terminal, approval gates and session memory — and it shares the same session library as your DSH Desktop, so work begun in the chat is still there when you open the desktop app.

## 🧭 How it works

- **In** — the message arrives over a WebSocket long connection. No callback URL, no reverse proxy, no public IP.
- **Through** — the bridge maps each chat (DM or group) to its own `dsh` agent, which reads and writes your real working directory.
- **Back** — thinking, approval requests and results return to the chat as native Feishu messages.
- **Shared** — the `web` and `desktop` runtime forms share one `~/.dsh` session library.

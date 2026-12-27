---
repo: "xiaYuTian11/maskit"
name: "maskit"
description: "Data Maskit — 100% local privacy masking & real-time restoration gateway for LLMs. Masks sensitive data in requests and restores it in streaming responses. Works with Cursor, Claude Code, Codex, Pi, and any tool with a configurable Base URL."
readmeQualityOk: true
url: "https://github.com/xiaYuTian11/maskit"
language: "Python"
languages: ["Python"]
languagePcts: [75]
topics: ["anthropic", "claude-code", "cursor", "data-masking", "llm", "mitmproxy", "openai", "pii", "privacy", "proxy"]
stars: 366
forks: 56
openIssues: 0
closedIssues: 19
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2026-09-09T12:36:06Z"
lastCommitAt: "2026-12-27T10:37:04Z"
lastReleaseAt: "2026-09-13T09:21:04Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 26
maintainers: ["xiaYuTian11"]
openGraphImageUrl: "https://opengraph.githubassets.com/44eb6b9536c1a8f0800162077d9e34a4f5d6bfb262443fced1fa380c5297df84/xiaYuTian11/maskit"
discussionCount: 0
---

---

## 💡 Why Maskit?

When using **Cursor, Claude Code, Codex, ChatGPT, or AI coding assistants**, confidential data is often silently sent to external cloud providers:

- 🔑 **Code Credentials & Secrets**: `sk-proj-...`, `ghp_...`, Cloud AccessKeys, JWTs, PEM private keys;
- 🌐 **Internal Infrastructure**: Database strings (`mysql://root:pass@192.168.1.50:3306/db`), private IPs, internal domains;
- 👤 **Business Privacy (PII)**: Phone numbers, ID numbers, personal names, emails, credit cards, codenames;
- 🖼️ **Screenshots & Attachments**: Error screenshots, ID badges, images embedded in Word / PPT, scanned PDFs — **visually exposed yet invisible to standard regex**.

**Maskit's Mission**: A zero-overhead local privacy gateway between your developer tools and external LLMs — **mask secrets into structured tokens (and black out sensitive pixels) before egress, then restore them in real-time typewriter stream as answers arrive!**

---

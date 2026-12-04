---
repo: "Dicklesworthstone/cass_memory_system"
name: "cass_memory_system"
description: "Procedural memory for AI coding agents: transforms scattered session history into persistent, cross-agent memory so every agent learns from every other"
readmeQualityOk: true
url: "https://github.com/Dicklesworthstone/cass_memory_system"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["ai-agents", "bun", "developer-tools", "memory", "typescript"]
stars: 489
forks: 53
openIssues: 1
closedIssues: 93
watchers: 4
contributors: 2
recentReleases: 0
createdAt: "2025-12-07T20:45:32Z"
lastCommitAt: "2026-12-04T20:31:35Z"
lastReleaseAt: "2026-04-16T19:55:15Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 34
maintainers: ["Dicklesworthstone"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1111896892/d1c14a5b-7279-4757-bd41-cb2c009f5973"
---

# cass-memory

**Procedural memory for AI coding agents.**
Transforms scattered agent sessions into persistent, cross-agent memory—so every agent learns from every other agent's experience.

**One-liner install (Linux/macOS):**

```bash
curl -fsSL "https://raw.githubusercontent.com/Dicklesworthstone/cass_memory_system/main/install.sh?$(date +%s)" \
  | bash -s -- --easy-mode --verify
```

**Or via package managers:**

```bash
# macOS/Linux (Homebrew)
brew install dicklesworthstone/tap/cm

# Windows (Scoop)
scoop bucket add dicklesworthstone https://github.com/Dicklesworthstone/scoop-bucket
scoop install dicklesworthstone/cm
```

---

## 🤖 Agent Quickstart (JSON)

**Always use `--json` in agent contexts.** stdout = data, stderr = diagnostics, exit 0 = success.

```bash
# 1) Get task-specific memory before you start
cm context "implement auth rate limiting" --json

# 2) See the minimum viable workflow
cm quickstart --json

# 3) Build the playbook (memory onboarding)
cm onboard status --json
cm onboard sample --fill-gaps --json
cm onboard read /path/to/session.jsonl --template --json
cm onboard mark-done /path/to/session.jsonl
```

---
repo: "Mindburn-Labs/helm-ai-kernel"
name: "helm-ai-kernel"
description: "Fail-closed execution firewall for AI agents: quarantine MCP tools, proxy OpenAI-compatible requests, emit signed receipts, and verify EvidencePacks offline."
readmeQualityOk: true
url: "https://github.com/Mindburn-Labs/helm-ai-kernel"
homepage: "https://helm.docs.mindburn.org/"
language: "Go"
languages: ["Go"]
languagePcts: [77]
topics: ["ai-agents", "ai-security", "developer-tools", "llm-security", "mcp", "model-context-protocol", "self-hosted", "zero-trust", "agent-security", "evidencepack"]
stars: 53
forks: 5
openIssues: 2
closedIssues: 37
watchers: 2
contributors: 9
recentReleases: 0
createdAt: "2026-02-15T12:51:47Z"
lastCommitAt: "2026-12-08T17:41:50Z"
lastReleaseAt: "2026-07-06T10:30:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 48
maintainers: ["mindburnlabs", "peycheff-com"]
openGraphImageUrl: "https://opengraph.githubassets.com/86c7374d91d2872f6a87296e09df6a587e971e695dd8ee8ef49471b2629b5292/Mindburn-Labs/helm-ai-kernel"
discussionCount: 7
---

# HELM AI Kernel

**Fail-closed execution firewall for AI agents.**

HELM evaluates agent actions that reach its hooks, wrappers, proxies, MCP
boundaries, or API. It returns `ALLOW`, `DENY`, or `ESCALATE`. For signed
decisions, use the receipt to verify integrity and check the signer against
a trusted public key. See [trusted verification](https://github.com/Mindburn-Labs/helm-ai-kernel/blob/HEAD/docs/reference/workstation-governance.md#local-signer-and-trusted-verification).

## Try It

```bash
brew install mindburn-labs/tap/helm-ai-kernel
helm-ai-kernel                 # interactive TTY → operator TUI
# Text catalog: HELM_NO_TUI=1 helm-ai-kernel   (also TERM=dumb / pipes)
helm-ai-kernel setup claude-code --yes
# Codex: helm-ai-kernel setup codex --yes
# Hermes: helm-ai-kernel setup hermes --scope user --yes
# DeepSeek: helm-ai-kernel setup deepseek --scope user --yes
```

The fully qualified Homebrew install adds the tap and trusts only this formula.
See [Homebrew Tap Trust](https://docs.brew.sh/Tap-Trust).

The verification command takes the recorded hook receipt path.

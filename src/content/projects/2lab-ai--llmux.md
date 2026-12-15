---
repo: "2lab-ai/llmux"
name: "llmux"
description: "Several Claude subscriptions, how much is left at a glance. Then Claude, GPT and Grok as native agents in the same Claude Code session, through one local proxy that routes by model name."
readmeQualityOk: true
url: "https://github.com/2lab-ai/llmux"
homepage: "https://github.com/2lab-ai/llmux/blob/main/docs/llmux-islands.md"
language: "Rust"
languages: ["Rust"]
languagePcts: [86]
topics: ["claude-code", "codex", "grok", "llm-proxy", "macos-menubar", "multi-model", "subscription-usage"]
stars: 10
forks: 3
openIssues: 86
closedIssues: 51
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-06-12T12:18:30Z"
lastCommitAt: "2026-12-15T10:06:49Z"
lastReleaseAt: "2026-07-02T06:14:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 49
maintainers: ["icedac", "zhuge-liang-bot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1267304958/27e64619-838f-4a8e-91f3-c5732c5060aa"
---

# llmux

**Several Claude subscriptions. How much is left, at a glance.**

Then let Claude, GPT and Grok work in the same Claude Code session.

---

llmux Islands is a native desktop companion for macOS and Linux (KDE/Qt). It shows every connected account, how much of its 7-day window is left, and when it resets. Underneath is llmux: a local proxy on `localhost:3456` that holds your accounts and routes each request by model name. Claude Code, Codex CLI and Google's Antigravity CLI (`agy`) talk to llmux instead of the provider, so one session can reach Claude, Codex (GPT), Grok and OpenRouter accounts; a Codex or agy session can also reach Gemini accounts (Claude Code cannot select gemini models).

## Start with Islands

The same Homebrew cask selects the macOS app or the Linux build for x86_64 or arm64.
On Linux, install the [Qt and KDE runtime packages](https://github.com/2lab-ai/llmux/blob/HEAD/llmux-islands-linux/README.md#install-with-homebrew) first.
For a fresh install, name both packages so Homebrew can trust just these two items.

```bash
brew install 2lab-ai/tap/llmux 2lab-ai/tap/llmux-islands
```

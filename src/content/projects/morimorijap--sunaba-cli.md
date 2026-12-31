---
repo: "morimorijap/sunaba-cli"
name: "sunaba-cli"
description: "One-command devcontainer sandbox CLI for AI agent development (Claude Code / Codex / Gemini CLI)"
readmeQualityOk: true
url: "https://github.com/morimorijap/sunaba-cli"
homepage: "https://github.com/morimorijap/sunaba-cli"
language: "Python"
languages: ["Python"]
languagePcts: [92]
topics: ["ai-agents", "claude-code", "cli", "codex", "devcontainer", "gemini-cli", "sandbox"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-04-13T01:18:42Z"
lastCommitAt: "2026-12-31T11:22:56Z"
lastReleaseAt: "2026-09-24T08:49:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 75
undervaluedScore: 30
maintainers: ["morimorijap"]
openGraphImageUrl: "https://opengraph.githubassets.com/1821132c13160c4d83c14b3924c708a63a91e6f6c92964694657c4aaa85e7930/morimorijap/sunaba-cli"
---

# sunaba-cli

> 日本語版は [README.ja.md](https://github.com/morimorijap/sunaba-cli/blob/HEAD/README.ja.md) にあります。

> **0.3.0 (2026-09-24)** is the first tagged release. It fixes a
> `--stack secrets` bug: the generated gitleaks config detected nothing.
> If you used that stack before, see the [CHANGELOG](https://github.com/morimorijap/sunaba-cli/blob/HEAD/CHANGELOG.md#security).
> It also adds opt-in Semgrep and Trivy merge gates (`--stack security-ci`).

**One-command devcontainer sandboxes for AI agent development.**

`sunaba` (Japanese for "sandbox") scaffolds isolated, disposable devcontainer
environments pre-wired for [Claude Code](https://claude.com/claude-code),
[OpenAI Codex CLI](https://github.com/openai/codex), and the
[Google Antigravity CLI](https://antigravity.google) (`agy`, the successor to
Gemini CLI) — plus MCP servers, cloud SDKs, and project scaffolding. Break it,
throw it away, make another one.

---

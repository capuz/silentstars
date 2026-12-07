---
repo: "dhruvil-codes/airgap"
name: "airgap"
description: "Free MCP server: your coding agent's installs, builds and tests run in disposable cloud microVMs."
readmeQualityOk: true
url: "https://github.com/dhruvil-codes/airgap"
homepage: "https://useairgap.dev"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [55, 30]
topics: ["mcp", "model-context-protocol", "rust", "sandbox", "security-tools", "agentbox", "claude-code", "coding-agents", "cursor", "droid"]
stars: 17
forks: 1
openIssues: 5
closedIssues: 5
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-11-17T13:45:14Z"
lastCommitAt: "2026-12-07T13:59:35Z"
lastReleaseAt: "2026-12-05T10:48:59Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "release_machine"]
healthScore: 83
undervaluedScore: 50
maintainers: ["dhruvil-codes", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1461469760/b932b81a-9b76-45a0-bd0e-bc4c4ffb5445"
discussionCount: 0
---

# airgap

**Let your agent run anything. Just not on your machine.** airgap runs your coding agent's installs, builds and tests in disposable microVMs, scans untrusted text for prompt injection, and scrubs secrets from logs.

## What is airgap?

AI coding agents like Claude Code, Cursor and Droid often need to run code: install packages, build a project, run its tests, or try a fix from a pull request. Normally that code runs on your own computer, next to your SSH keys, cloud tokens and private files. If the code is malicious, your machine pays for it.

airgap gives your agent a safe place to do that work instead. It is a small program that runs next to your editor. When your agent needs to run something, airgap sends only the files it needs to a fresh, throwaway Linux virtual machine on GMI Cloud, runs it there, and brings back the result. The virtual machine is deleted afterwards.

Along the way it also:

- checks issue and PR text for hidden instructions aimed at your agent,
- warns about risky install scripts in `package.json`, `requirements.txt` or `Cargo.toml`,
- removes passwords, tokens and keys from logs before your agent sees them.

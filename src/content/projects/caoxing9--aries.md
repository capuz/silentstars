---
repo: "caoxing9/aries"
name: "aries"
description: "One brain, every device: command your AI agents (Claude Code, Codex, Gemini, Antigravity, Grok) from your Mac, iPhone and Android"
readmeQualityOk: true
url: "https://github.com/caoxing9/aries"
homepage: "https://caoxing9.github.io/aries/"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [48, 39]
topics: ["agentic-coding", "ai-agents", "ai-coding", "android", "claude-code", "codex", "coding-agent", "developer-tools", "electron", "expo"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 25
watchers: 0
contributors: 7
recentReleases: 10
createdAt: "2026-11-07T03:47:22Z"
lastCommitAt: "2026-12-24T12:34:42Z"
lastReleaseAt: "2026-11-12T09:09:28Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 63
maintainers: ["caoxing9", "github-actions[bot]", "HynLcc"]
openGraphImageUrl: "https://opengraph.githubassets.com/f66f9be7bc58adc8ce27e21e6bbba52e301687fc98b8ffec9839b0305fcb3571/caoxing9/aries"
---

One brain, every device: command your AI agents from your Mac, iPhone and Android.

---

Aries runs your coding agents (Claude Code, Codex, Gemini CLI, Antigravity, Grok Build and DeepSeek Harness) through its own Rust service on
your computer, and Aries is the window onto them: start agents, follow their work, review the diffs, answer their questions, from your
Mac or from your phone, all talking to the same daemon. The service is Rust
([`crates/aries-service/`](https://github.com/caoxing9/aries/blob/HEAD/crates/aries-service)), the Mac app is Electron and React ([`desktop/`](https://github.com/caoxing9/aries/blob/HEAD/desktop/README.md)),
and the phone app (iPhone and Android) is Expo and React Native ([`mobile/`](https://github.com/caoxing9/aries/blob/HEAD/mobile/README.md)); what the two apps share is
in [`packages/`](https://github.com/caoxing9/aries/blob/HEAD/packages).

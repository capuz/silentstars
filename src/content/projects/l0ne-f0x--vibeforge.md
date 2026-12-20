---
repo: "L0nE-F0x/VibeForge"
name: "VibeForge"
description: "Your coding agents, forged into one desk. An open-source desktop for Omarchy that runs Claude Code, Codex, Grok and every coding CLI you use — agents, routines, tasks and real terminals."
readmeQualityOk: true
url: "https://github.com/L0nE-F0x/VibeForge"
homepage: "https://vibe-forge.net/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [90]
topics: ["ai-agents", "arch-linux", "claude-code", "codex", "coding-agents", "developer-tools", "electron", "grok", "hyprland", "omarchy"]
stars: 7
forks: 1
openIssues: 2
closedIssues: 3
watchers: 1
contributors: 4
recentReleases: 10
createdAt: "2026-06-10T15:34:09Z"
lastCommitAt: "2026-12-20T09:38:14Z"
lastReleaseAt: "2026-09-29T16:04:55Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 61
maintainers: ["L0nE-F0x", "nixfred", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c6d366f76ec20cdd38e575aac5834726c482b825e6336c9efbbfe84e35fae53f/L0nE-F0x/VibeForge"
---

An open-source desktop for <a href="https://omarchy.org">Omarchy</a> that runs Claude Code, Codex, Grok and the other coding CLIs you already use, side by side in real terminals.

---

VibeForge never calls a cloud model API and never holds a key to one. Every agent runs a CLI you are already signed in to (unless you opt in to [Local AI](#local-ai) for your own self-hosted server); VibeForge gives them a home. It remembers **who** does the work (agents with a brief, memory and skills), **where** they may work (allowed folders), **when** work starts (routines), and **what to review** when it ends (every run keeps its final screen, a transcript and the git diff since it began). No accounts. No telemetry. Everything on disk is plain YAML and Markdown. What it will and won't do is in [the principles](https://github.com/L0nE-F0x/VibeForge/blob/HEAD/docs/principles.md).

## Install

On Omarchy (or any Arch + Hyprland setup):

```bash
curl -fsSL https://vibe-forge.net/install | bash
```

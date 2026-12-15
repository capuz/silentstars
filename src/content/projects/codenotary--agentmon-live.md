---
repo: "codenotary/agentmon-live"
name: "agentmon-live"
description: "Your agent said done. AgentMon checked. A done gate for Claude Code, plus a live view of Claude Code, Codex and Kiro Crew sessions beside the chat or in your browser."
readmeQualityOk: true
url: "https://github.com/codenotary/agentmon-live"
homepage: "https://codenotary.com/agentmon-live"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [71, 26]
topics: ["ai-agents", "claude-code", "claude-code-plugin", "developer-tools", "i18n", "terminal-ui", "codex", "codex-plugin", "kiro-crew", "ai-coding-assistant"]
stars: 82
forks: 13
openIssues: 1
closedIssues: 14
watchers: 1
contributors: 9
recentReleases: 10
createdAt: "2026-10-25T15:04:14Z"
lastCommitAt: "2026-12-15T10:07:53Z"
lastReleaseAt: "2026-10-30T10:39:51Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 42
maintainers: ["vchaindz", "dolbik", "rishabhxnandekar21"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1433319154/06c3e3ac-43a4-49c8-ac3d-11e29e317054"
discussionCount: 0
---

- **Done gate** sends Claude Code back when checks fail, results predate the last edit, or no tests ran.
- **Live view** shows Claude Code, Codex and Kiro Crew sessions in one browser tab.
- **Review** lets you pick a month, inspect the commits and download a summary with **Share image**.

## Install

In a Claude Code session (2.1.308 or later):

```
/plugin install agentmon-live --marketplace codenotary/agentmon-live
```

Answer `y` to add the marketplace and pick a scope. There is nothing to set up. The pane opens by itself when the terminal is wide enough (not on the mobile app), or with `/agentmon`.

```sh
claude plugin install agentmon-live --marketplace codenotary/agentmon-live
```

Desktop app: click + next to the prompt box, then Plugins, Add marketplace with `codenotary/agentmon-live`, then Add plugin.

Or paste this into a Claude Code session:

```
Install the Claude Code plugin agentmon-live from the marketplace codenotary/agentmon-live
(claude plugin install agentmon-live --marketplace codenotary/agentmon-live). Tell me to restart
Claude Code when done.
```

---
repo: "tzachbon/srulik-toolkit"
name: "srulik-toolkit"
description: "Twenty-six focused skills for understanding, planning, and shipping software with Claude Code, Codex, and Cursor."
readmeQualityOk: true
url: "https://github.com/tzachbon/srulik-toolkit"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [57, 37]
topics: ["agent-skills", "claude-code", "codex", "developer-tools", "tdd", "cursor"]
stars: 6
forks: 1
openIssues: 7
closedIssues: 34
watchers: 0
contributors: 4
recentReleases: 8
createdAt: "2026-09-09T18:33:30Z"
lastCommitAt: "2026-12-26T11:59:42Z"
lastReleaseAt: "2026-11-11T17:14:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 62
maintainers: ["tzachbon", "mat4n"]
openGraphImageUrl: "https://opengraph.githubassets.com/bed39557b4540f2a7e66c06cc56a7efb17b5bed60c7a081f35f400606580b50b/tzachbon/srulik-toolkit"
---

# Srulik Toolkit

**Twenty-eight focused skills for understanding, planning, and shipping software with Claude Code, Codex, and Cursor.**

[Install](#install) · [Skills](#skills) · [mcporter](#mcporter-plugin) · [Contributing](#contributing) · [Reference](https://github.com/tzachbon/srulik-toolkit/blob/HEAD/docs/reference.md)

Each skill works on its own. Install the plugin, then name a skill or describe
the task in plain language. `handoff` runs only when named.

## Install

Restart your agent after installing. Updates, uninstall, and hook details are in
the [reference](https://github.com/tzachbon/srulik-toolkit/blob/HEAD/docs/reference.md).

### Claude Code

```text
/plugin marketplace add tzachbon/srulik-toolkit
/plugin install srulik-toolkit@srulik-toolkit
```

### Codex

```bash
codex plugin marketplace add tzachbon/srulik-toolkit --ref main
codex plugin add srulik-toolkit@srulik-toolkit
```

Then open `/hooks` and trust the plugin hook.

### Cursor

```bash
git clone https://github.com/tzachbon/srulik-toolkit.git
cp -R srulik-toolkit/plugins/srulik-toolkit ~/.cursor/plugins/local/srulik-toolkit
```

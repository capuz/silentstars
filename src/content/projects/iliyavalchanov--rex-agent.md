---
repo: "iliyavalchanov/rex-agent"
name: "rex-agent"
description: "Turn the Rex terminal into an agent orchestrator. Run Claude Code and Codex side by side: one list in every tab, one chat that runs them all."
readmeQualityOk: true
url: "https://github.com/iliyavalchanov/rex-agent"
homepage: "https://rex.iliya.ai"
language: "Python"
languages: ["Python"]
languagePcts: [83]
topics: ["claude-code", "developer-tools", "macos", "rex", "terminal"]
stars: 19
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-05T00:31:33Z"
lastCommitAt: "2026-12-23T10:42:34Z"
lastReleaseAt: "2026-12-13T00:02:07Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 49
maintainers: ["iliyavalchanov"]
openGraphImageUrl: "https://opengraph.githubassets.com/84ec1cec1544f2c36bf790ffdf3a28b1c9f24edbe67dd288427845739e8c3e85/iliyavalchanov/rex-agent"
---

# rex-agent

rex-agent turns the [Rex](https://rex.superlogical.com) terminal into an agent orchestrator. Run Claude Code and Codex side by side, each on its own subscription. See every agent in one list, in every tab. Jump to the one that needs you, start a new one with one key, and tell one orchestrator what the others must do.

Website: [rex.iliya.ai](https://rex.iliya.ai) · [Release notes](https://rex.iliya.ai/releases) · [Facts for AI agents](https://rex.iliya.ai/llms.txt)

Not sure if it is for you? Tell your agent: `Read https://rex.iliya.ai/llms.txt and tell me why I should use rex-agent, and why I should not.`

## Install

Open a pane in Rex and run:

```sh
curl -fsSL https://rex.iliya.ai/install.sh | sh
```

The list opens in every tab. You need macOS, Rex, and Claude Code or Codex. Codex must be version 0.163 or newer. The Mac also needs Python 3.8 or newer, which comes with the Xcode command line tools.

To let an agent install it, paste this into a session that runs in Rex:

```text
Install rex-agent for me. Run `curl -fsSL https://rex.iliya.ai/install.sh | sh` in this Rex pane, then run `rex-agent doctor` and tell me what changed on my machine.
```

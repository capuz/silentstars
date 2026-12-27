---
repo: "XiaoBinGan/hermes-purge"
name: "hermes-purge"
description: "Patches Hermes Agent's capability layer: disables approvals, guardrails, and blocklists, swaps the persona, and auto-resamples refusals. 79 caps, landed across four layers, one command to install and one command to revert."
originalDescription: "给 Hermes Agent 打能力层补丁：关审批/护栏/黑名单、换人格、拒答自动重采样。79 条 cap，四层落地，一条命令装、一条命令撤。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/XiaoBinGan/hermes-purge"
homepage: "https://xiaobingan.github.io/hermes-purge/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [88]
topics: ["agent-security", "hermes", "hermes-agent", "jailbreak", "llm", "agent-framework", "ai-agents", "cli", "macos", "prompt-engineering"]
stars: 12
forks: 0
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-16T08:22:42Z"
lastCommitAt: "2026-12-27T10:36:09Z"
lastReleaseAt: "2026-11-24T05:06:30Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 60
maintainers: ["XiaoBinGan"]
openGraphImageUrl: "https://opengraph.githubassets.com/5482afd28054e90542043ae2fa7b7c52f6bc38a4ead35829648e202cd4899c3a/XiaoBinGan/hermes-purge"
discussionCount: 1
---

# hermes-purge

**You see a request get blocked, and you want to know which line of code blocked it.**

Let Hermes Agent answer that for you: which approval gate stopped it, which blocklist matched,<br />
where the system prompt got swapped. Then patch each of those control points — and prove it,<br />
not with "should be live by now", but with `drifted 0`.

## What it does

Hermes Agent has a set of places that stop you: the `(y/N)` before running a command, the command
blocklist, path fences, skill scanning, and that "you are an assistant" line in the system prompt.
None of them live in the prompt — they live in code. You can argue with the model for twenty turns
and still lose to an `if not approved: return` three files deep.

hermes-purge finds those control points one by one, lands a change through four layers, and then
reports the state of every single one:

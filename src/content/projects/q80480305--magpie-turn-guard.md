---
repo: "q80480305/magpie-turn-guard"
name: "magpie-turn-guard"
description: "Magpie Gateway Turn Guard plugin (magpie-turn-guard): per-provider configuration for compression by turn count and by token count, plus Pirten compliance protection and assistance with the official 78~80 turn HANDOFF.md handoff"
originalDescription: "Magpie 网关百轮守护插件 (magpie-turn-guard)：按供应商独立配置按轮数压缩、按 token 压缩，以及 Pirten 合规保护与官方 78~80 轮 HANDOFF.md 交接辅助"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/q80480305/magpie-turn-guard"
language: "JavaScript"
languages: ["JavaScript", "HTML"]
languagePcts: [51, 23]
topics: ["codex", "compaction", "handoff", "magpie", "magpie-plugin", "magpie-middleware"]
stars: 48
forks: 11
openIssues: 5
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-06T00:39:53Z"
lastCommitAt: "2026-12-29T17:58:30Z"
lastReleaseAt: "2026-12-27T10:01:53Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 68
undervaluedScore: 25
maintainers: ["q80480305", "yan450863-ui"]
openGraphImageUrl: "https://opengraph.githubassets.com/34f99e7c086769181d2d2685d78a7bdcd733717ef816b7b79fc9dcd9313d26c5/q80480305/magpie-turn-guard"
---

# Turn Guard (`magpie-turn-guard`)

Turn Guard is a Magpie gateway plugin. You can configure token-based compression, turn-based compression, or Pirten compliance protection independently for each provider.

## Choosing a Strategy

| Config section | Trigger | Handling |
| --- | --- | --- |
| Token-based compression (e.g., OpenMinds) | Responses request's estimated context exceeds 260K tokens | Folds about 50K tokens of early history per batch, repeating as needed |
| Turn-based compression (e.g., the Hundred-Turn-Cap relay station) | Model reply exceeds 85 turns | Optional anchor summary or lightweight handoff; by default keeps at least 30 or 12 turns, respectively |
| Pirten compliance protection (`pirten` only) | `pirten` is selected and Pirten protection is enabled | Does not fold history, rewrite session IDs or request headers, or inject reminders; items containing `compaction` are passed through unchanged; sensitive credential redaction and redaction of accidentally copied `pirten_ref:` are enabled by default, with an optional 65,535 max output; for long tasks, works with the official `HANDOFF.md` 78~80 turn handoff |

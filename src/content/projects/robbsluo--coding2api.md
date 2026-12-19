---
repo: "RobbsLuo/Coding2API"
name: "Coding2API"
description: "Wraps 14 built-in channels, including WorkBuddy Code (domestic and international), TRAE, Qoder, and GitHub Copilot, as OpenAI / Responses / Anthropic-compatible APIs. Features include a shared credential pool with session-sticky scheduling, model merging with quota probing and automatic check-in, per-user usage statistics, and API Key quota rate limiting. Reverse-engineered interfaces, for learning and research only."
originalDescription: "把 WorkBuddy Code（国内 / 国际站）、TRAE、Qoder、GitHub Copilot 等 14 个内置渠道封装为 OpenAI / Responses / Anthropic 兼容 API：公共凭证池与会话粘性调度、模型合并与额度探测 / 自动签到、按人用量统计与 Key 配额限流。逆向接口，仅供学习研究。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/RobbsLuo/Coding2API"
homepage: "https://github.com/RobbsLuo/Coding2API/pkgs/container/coding2api"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [53, 34]
topics: ["api-gateway", "codebuddy", "fastapi", "anthropic", "claude-code", "codex", "credential-pool", "llm-gateway", "openai-compatible", "workbuddy-code"]
stars: 72
forks: 22
openIssues: 1
closedIssues: 41
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-09-11T00:16:09Z"
lastCommitAt: "2026-12-19T16:44:54Z"
lastReleaseAt: "2026-12-11T09:19:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 45
maintainers: ["RobbsLuo", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1b3bdff16a4267fdac760f00eb67a0f79680f0c9058f63a165e0ba383d04f477/RobbsLuo/Coding2API"
---

# Coding2API

Wraps 14 built-in channels (see `KNOWN_PROVIDERS`; generic is not counted: CodeBuddy / WorkBuddy Code domestic and international, TRAE SOLO, OpenCode Zen, OpenCode Go, Kilo, Qoder, CodeArts, OfficeAce, Xiaohuanxiong, Lingxi, GitHub Copilot, Qwen Code, MiniMax Code) and an optional generic OpenAI-compatible upstream into a unified OpenAI-compatible API: shared credential pool, unified model names, automatic scheduling, and per-user usage statistics.

> Channel rename: CodeBuddy was officially renamed **WorkBuddy Code** on 2026-12-14 (5.0 released on 12-15). Elsewhere in this document, display names are uniformly written as "CodeBuddy / WorkBuddy Code", but **provider ids are unchanged** and remain `codebuddy` / `codebuddy_intl` (backward compatible with DB / config).

> **Warning**
>
> Reverse-engineered interfaces, for learning and research only; no security audit has been performed. Public deployments require a reverse proxy, authentication, and an IP allowlist.

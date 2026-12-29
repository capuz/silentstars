---
repo: "arcships/aimux"
name: "aimux"
description: "Unified LLM access layer in Rust — one API for 325 AI providers. 统一 LLM 服务接入层：一套 API 接入 325 家 AI 服务商。"
readmeQualityOk: true
url: "https://github.com/arcships/aimux"
language: "Rust"
languages: ["Rust"]
languagePcts: [76]
topics: ["ai", "c", "flutter", "go", "java", "kotlin", "llm", "llm-api", "llm-providers", "nodejs"]
stars: 302
forks: 26
openIssues: 21
closedIssues: 128
watchers: 3
contributors: 12
recentReleases: 5
createdAt: "2026-07-28T04:58:46Z"
lastCommitAt: "2026-12-29T08:05:14Z"
lastReleaseAt: "2026-12-08T11:13:42Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 96
undervaluedScore: 30
maintainers: ["cunninghamcard-bit", "eric8810", "yyhhyyyyyy"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1314553634/6cd86c15-07ad-4755-b65e-70f297807a60"
---

# aimux

> **A unified LLM access layer written in Rust. One API for [331 provider names](https://github.com/arcships/aimux/blob/HEAD/docs/api/providers.md).**

> **0.9.0 is a breaking release**: developer-tooling modules moved into the new
> `aimux-devtools` crate with zero globals (RFC-0051), recording moved to strict
> Schema 3 + transport replay (RFC-0048), token usage counters widened from
> `u32` to `u64` (#591), and Decision Models upgraded to V4 multimodal
> `DecisionState` (#580). See [Upgrading to 0.9](https://github.com/arcships/aimux/blob/HEAD/docs/upgrading-to-0.9.md)
> before moving a 0.8 integration (and [Upgrading to 0.8](https://github.com/arcships/aimux/blob/HEAD/docs/upgrading-to-0.8.md)
> if you are coming from 0.7).

aimux is a Rust implementation of a unified LLM provider access layer. It
collapses the HTTP APIs of every AI provider into a single
`dyn LanguageModel` interface that anything upstream can call.

Unlike **rig** or **langchain**, aimux does **not** build agent loops, RAG, or
orchestration — it focuses exclusively on unifying service access. That is the
difference: aimux is an access layer, those are orchestration layers.

---

---
repo: "sanshengai/sansheng-write"
name: "sansheng-write"
description: "Claude Code skill for Chinese long-form & WeChat article production · Chinese long-form writing and WeChat Official Account content production"
originalDescription: "Claude Code skill for Chinese long-form & WeChat article production · 中文长文与公众号内容生产"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/sanshengai/sansheng-write"
language: "Python"
languages: ["Python"]
languagePcts: [95]
topics: ["agent-skills", "ai-writing", "chinese-writing", "claude-code", "claude-skill", "content-creation", "copywriting", "llm", "wechat"]
stars: 9
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-07-30T05:17:29Z"
lastCommitAt: "2026-12-22T10:37:13Z"
lastReleaseAt: "2026-08-05T05:19:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 45
maintainers: ["sanshengai"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1316860358/586a6c73-9ba2-41d1-9b8e-4ab859cd2dce"
---

# sansheng-write · A Chinese long-form writing and publishing engine for the era of strong models

> **Give “writing like yourself” back to large models and real source material, and hand “error-free typesetting, audio and video, draft read-back, and archiving” to deterministic Python tools.**

**Chinese** | [English](https://github.com/sanshengai/sansheng-write/blob/HEAD/README_EN.md)

---

## How the work is divided

**Writing is left to the model and you.** There is no banned-word list, sentence-length quota, or imitation manual. Before drafting, it reads only two things of yours: `context.md` (who you are and who you're writing for) and `voice-anchors.md` (a few passages you wrote by hand). The reference pages explain how to make judgments; they are not a format you must fill in.

**The parts that must not go wrong are handed to scripts.** Typesetting, image formats, draft upload, read-back verification, and archiving are all pure Python commands. Each step can be re-run on its own.

**Materials are read only when needed.** `SKILL.md` contains only a routing table. The agent opens one reference page based on what you need this time:

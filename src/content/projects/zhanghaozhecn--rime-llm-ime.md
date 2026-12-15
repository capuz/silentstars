---
repo: "zhanghaozhecn/rime-llm-ime"
name: "rime-llm-ime"
description: "A modified Weasel (小狼毫) build that reranks candidates with a local LLM and gets the text before the cursor in real time via TSF"
originalDescription: "小狼毫改版，使用本地LLM重排候选，通过TSF实时获取光标上文"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/zhanghaozhecn/rime-llm-ime"
language: "C++"
languages: ["C++"]
languagePcts: [84]
topics: ["chinese-input-method"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-06T04:37:21Z"
lastCommitAt: "2026-12-15T15:05:23Z"
lastReleaseAt: "2026-08-31T10:47:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 45
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/61d889aad61594fe1bfeb60d162ab3172f822bf5aa4b981fe1e03cf90b51c52d/zhanghaozhecn/rime-llm-ime"
---

# rime-llm-ime — Weasel (小狼毫) that reranks candidates with AI

> **Released v2026.12.15-7 on 2026-12-15 (automatic full refinement + hidden slots + standalone hint bar)**
> - **Automatic full refinement**: after each keystroke's regular candidates and ordering settle, a background beam10 + `ResetCache` full refinement runs automatically (`Beam::RunFull` cold-searches the full code, does not read or write the incremental cache, and merges in correction edges). Results are stored only in **hidden slots**; the regular candidate window, first candidate, and numbering are not affected.
> - **Extra rebeam key**: `rebeam_key` now selects the hidden refined sentence (default key when unset is the backtick `` ` ``; an explicit empty string disables it; `RIME_LLM_REBEAM=0` turns it off). When ready, pressing that key commits from a temporary single-candidate menu. While computing, the key is swallowed without waiting; ordinary next keys are handled as usual, cancelling the old task and rescheduling.

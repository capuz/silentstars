---
repo: "zhanghaozhecn/rime-llm-rerank"
name: "rime-llm-rerank"
description: "Weasel plugin that reranks candidates with a local LLM and fetches the preceding text at the cursor in real time via UIA"
originalDescription: "小狼毫插件，使用本地LLM重排候选，通过UIA实时获取光标上文"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/zhanghaozhecn/rime-llm-rerank"
language: "Lua"
languages: ["Lua", "C"]
languagePcts: [47, 34]
topics: ["chinese-input-method"]
stars: 12
forks: 2
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-28T05:13:06Z"
lastCommitAt: "2026-12-15T15:05:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 51
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/33d8dda2266fc427c0eddb173b0ff222cf2539cc2bb217d84a9544c3fa39c375/zhanghaozhecn/rime-llm-rerank"
---

# RIME LLM Candidate Reranking (rime-llm-rerank)

> **2026-12-15 Automatic full-scale refinement + hidden slot + standalone hint bar (synced with source v2026.12.15-7)**—
> - After the regular beam sort on each keystroke, a beam10 full refinement is scheduled automatically in the background (`Beam::RunFull` cold search over the whole code; it does not read or write the incremental cache; corrections are merged in). Results are stored only in the hidden slot. **The regular candidate box and the first choice are unchanged.** The bridge exports `llm.cloud_rebeam_submit/query/reset` plus a background worker (pause coalescing `RIME_LLM_CLOUD_QUIET_MS`, default 100ms; cancel/deadline default 700ms).
> - `rebeam_key` is now an extra reselect key. **When the key is missing, the default is the backtick `` ` ``**; an explicit empty string disables it. When ready, pressing it commits the refined sentence (as a temporary single-candidate menu). While computing, the key is swallowed without waiting. The next ordinary key is handled as usual and cancels the old task. `RIME_LLM_REBEAM=0` disables it.

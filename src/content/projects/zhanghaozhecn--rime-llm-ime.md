---
repo: "zhanghaozhecn/rime-llm-ime"
name: "rime-llm-ime"
description: "Weasel (小狼毫) fork that re-ranks candidates with a local LLM, obtaining the preceding text in real time via TSF"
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
lastCommitAt: "2026-12-08T13:45:36Z"
lastReleaseAt: "2026-08-31T10:47:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 45
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/61d889aad61594fe1bfeb60d162ab3172f822bf5aa4b981fe1e03cf90b51c52d/zhanghaozhecn/rime-llm-ime"
---

# rime-llm-ime — Weasel IME that re-ranks candidates with AI

> **Release 2026-12-03 (v2026.12.03-2)**
>
> - **Unified whole-sentence mode (new)**: whole sentence = **LLM Route A beam outputs the sentence directly**. Candidate 1 = the beam's top full-length sentence; candidate 2 = **the longest confident prefix when not all are confident** (may span multiple words; selecting it commits only the prefix, and the remaining keys continue composing); **when all are confident, only candidate 1 is shown** (2026-12-03 real-device feedback: two full-sentence candidates made the long-sentence candidate box too wide). Confidence **τ=0.99 + consecutive confidence** (2026-12-03 evening, wiki176 per-keystroke typing simulation relabeling: the old 0.8 threshold / taking the last j-prefix ≥ τ had only 78.26% precision; the consecutive criterion with τ0.99 gives prefixes 31/31=100% and full sentences 81/82=98.78%). No longer uses ngram sentence composition, sentence CE, automatic prefix confirmation, `prefix_dyn`, or `native_sent`, and does not automatically select words. Beam quality matches the pure-beam Route A prototype (wiki176 strict 154/176, norm 162/176).

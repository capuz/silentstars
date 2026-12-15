---
repo: "JackXing875/NeneBot"
name: "NeneBot"
description: "Ayachi Nene is the cutest in the world!"
originalDescription: "綾地寧々は世界一可愛い！"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/JackXing875/NeneBot"
language: "Python"
languages: ["Python"]
languagePcts: [91]
stars: 17
forks: 3
openIssues: 1
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 1
createdAt: "2026-02-27T12:48:10Z"
lastCommitAt: "2026-12-15T15:04:57Z"
lastReleaseAt: "2026-12-15T13:02:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 74
undervaluedScore: 28
maintainers: ["JackXing875"]
openGraphImageUrl: "https://opengraph.githubassets.com/8b194ae4c8a7c8b4bcd083e431f75efbcc8c821fa351f3e264a7a654ff0660d9/JackXing875/NeneBot"
discussionCount: 1
---

# NeneBot

  Reference character: Ayachi Nene from <i>Sanoba Witch</i>

[**Chinese documentation**](https://github.com/JackXing875/NeneBot/blob/HEAD/README_ch.md) · [Quick start](#quick-start) · [API](#http-api) · [Customizing](#customizing-the-character) · [Roadmap](https://github.com/JackXing875/NeneBot/blob/HEAD/docs/ROADMAP.md)

---

NeneBot gives a character a voice. You provide a character card and, optionally, **dialogue samples**. For each message, NeneBot embeds it (`BAAI/bge-small-zh-v1.5`), finds the closest sample lines with FAISS, reranks them by intent and passes them to the LLM as tone references. It runs on your own machine or server, with the LLM of your choice.

The reference character is Ayachi Nene from *Sanoba Witch*. Making characters swappable without code changes is the next milestone on the [roadmap](https://github.com/JackXing875/NeneBot/blob/HEAD/docs/ROADMAP.md).

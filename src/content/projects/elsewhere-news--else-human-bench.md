---
repo: "elsewhere-news/else-human-bench"
name: "else-human-bench"
description: "An open-source benchmark for how well people use AI, based on the decisions they make in real conversations with AI agents."
originalDescription: "An open-source benchmark for how well people use AI, based on the decisions they make in real conversations with AI agents."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/elsewhere-news/else-human-bench"
homepage: "https://elsewhere.news/bench"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["benchmark", "agent"]
stars: 14
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 8
createdAt: "2026-12-07T13:40:11Z"
lastCommitAt: "2026-12-16T16:24:12Z"
lastReleaseAt: "2026-12-16T15:40:45Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 33
maintainers: ["PitayaK"]
openGraphImageUrl: "https://opengraph.githubassets.com/473fa80b8850997cd74be39db401f560d8c57a30ea681e71609ae656d33c299a/elsewhere-news/else-human-bench"
---

# else human bench

**An open-source benchmark for measuring how well people use AI.**

An open-source benchmark for how well people use AI.

We pick out the moments in your real conversations with AI that call for a decision from you, then evaluate the choices you made based on the information you could see at that time.

## Get started in one sentence

Send this sentence to your agent.

```text
Help me run else human bench following https://github.com/elsewhere-news/else-human-bench
```

You need Python 3.10 or later, locally saved session records, and a signed-in model service. Before starting, the agent will explain what it will read and which content will be sent to the model provider, and will wait for you to explicitly choose whether to share anonymous statistics with "elsewhere".

After the local scan finishes, you will first see the estimated tokens to be consumed, the estimated time, and your remaining subscription quota that can be checked. Standard evaluation is recommended; you can also choose a lightweight evaluation, a full evaluation, or only view local usage statistics. Viewing statistics alone does not call the evaluation model and does not upload anything.

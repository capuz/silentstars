---
repo: "jlee-ax/docpin"
name: "docpin"
description: "An AI research agent for comparing research papers, with a PDF reader that links answers to source passages. Explore connections across studies in a knowledge graph. Available as a Codex plugin."
readmeQualityOk: true
url: "https://github.com/jlee-ax/docpin"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [47, 42]
topics: ["codex-plugin", "document-analysis", "knowledge-graph", "pdf", "research", "source-available", "ai-agent", "rag", "research-agent", "literature-review"]
stars: 6
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-01T20:53:33Z"
lastCommitAt: "2026-12-13T18:15:54Z"
lastReleaseAt: "2026-12-13T17:51:37Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 62
maintainers: ["jlee-ax", "mwithgod3952"]
openGraphImageUrl: "https://opengraph.githubassets.com/88a0010f0fe9eddf8ed81f1aa37a8688c6dd62f6d8beb2e165c385d5beff66d8/jlee-ax/docpin"
---

DocPin builds a research plan for each question, starting with the evidence it needs from the literature.<br />
  Its answers distinguish what the authors report from what DocPin infers.

1. DocPin is a Codex plugin for research with PDF documents. For each question, the agent identifies the premises a conclusion depends on and looks for evidence in the current document or, when needed, in external sources. Concepts and relationships established in this work can guide later research.
2. With a **lightweight language model**, DocPin can work through calculations a paper omits and identify the conditions under which a result holds. It requires no separate embedding model or local GPU. DocPin’s research harness keeps the source material fixed during drafting and review. In a separate review, the model checks whether the evidence supports the reasoning and how fully the answer addresses the question. DocPin uses **Pi**, its model runtime, to access the model you select through your linked OpenAI account. New installations default to GPT‑6 Luna. You can change the model and adjust reasoning effort for each role. [GPT‑5.5 and GPT‑6 Luna evaluation records](#evaluation)
3.

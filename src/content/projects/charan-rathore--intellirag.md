---
repo: "charan-rathore/IntelliRAG"
name: "IntelliRAG"
description: "Ask a question about a library's docs or a teammate's repo and every sentence of the answer points at the line that proves it; when the source does not say, it refuses instead of guessing."
readmeQualityOk: true
url: "https://github.com/charan-rathore/IntelliRAG"
homepage: "https://intellirag-live-own-track.vercel.app"
language: "TypeScript"
languages: ["TypeScript", "Python"]
languagePcts: [53, 32]
topics: ["celery", "fastapi", "information-retrieval", "machine-learning", "nlp", "postgresql", "python", "rag", "retrieval-augmented-generation"]
stars: 5
forks: 0
openIssues: 6
closedIssues: 5
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-06-04T12:18:51Z"
lastCommitAt: "2026-12-22T20:15:14Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 53
maintainers: ["charan-rathore", "claude", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5df72a39bb299c9570e2a8343d2d5fa1a183d3d5e719c2616f3e016433bdccd2/charan-rathore/IntelliRAG"
---

Ask a question and every sentence of the answer points at the line that proves it.<br>
  When the source doesn't say, you get a plain no instead of a confident guess.

## Who it's for, and the problem

**You need an answer you can trust from docs you didn't write.** A chat model gives you one either way, and wrong answers usually arrive *with* sources attached. In a 2026 audit of two commercial RAG products, 98% and 100% of their wrong answers came with citations ([arXiv:2608.26385](https://arxiv.org/abs/2608.26385)). The retriever finds something on the topic and the model fills the gap.

**IntelliRAG decides whether the evidence exists before any model runs.** Every passage gets a calibrated score, and only passages that clear an evidence gate may be cited. If none clear it, you get a refusal and no citations. You can check it on the landing page: ask p-queue or node-redis anything, or drop in a file of your own. The product's own search and gate answer in your browser, with no model and no key.

**Your coding agent can use the same check.** Claude Code, Codex or Hermes can call IntelliRAG over MCP before quoting docs in a PR or a reply, and get passages or a refusal back.

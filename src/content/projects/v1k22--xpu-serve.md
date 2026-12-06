---
repo: "v1k22/xpu-serve"
name: "xpu-serve"
description: "Experimental engine to run LLMs on Intel platforms."
readmeQualityOk: true
url: "https://github.com/v1k22/xpu-serve"
language: "C++"
languages: ["C++"]
languagePcts: [93]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-06T19:00:51Z"
lastCommitAt: "2026-12-06T12:21:17Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 47
maintainers: ["v1k22"]
openGraphImageUrl: "https://opengraph.githubassets.com/14f89efefe5e7f2b499b3247aa0bc7e5a327bdebab77272d5737b9633d4ceb46/v1k22/xpu-serve"
---

# xpu-serve
Experimental engine to run LLMs on Intel platforms.

One repo, one binary: the model code, the engine, the tokenizer, chat templates and an OpenAI-compatible server all
live here, and the math runs on Intel GPUs through our SYCL backend (our own kernels, oneMKL for large matmuls). Read
[DESIGN.md](https://github.com/v1k22/xpu-serve/blob/HEAD/DESIGN.md) for the why and [TODO.md](https://github.com/v1k22/xpu-serve/blob/HEAD/TODO.md) for the plan.

**Status: v0.4.** Language models, decision models, embedding models, a text-to-image model and a robot policy, one
request at a time, on Intel GPUs. **[model_recipes.md](https://github.com/v1k22/xpu-serve/blob/HEAD/model_recipes.md) has the commands for every model (the reference setting and the
optimized one) and what was measured**; this page says what is supported and how the APIs look.
[CLAUDE.md](https://github.com/v1k22/xpu-serve/blob/HEAD/CLAUDE.md) maps the code.

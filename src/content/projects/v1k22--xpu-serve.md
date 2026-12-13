---
repo: "v1k22/xpu-serve"
name: "xpu-serve"
description: "Experimental engine to run LLMs on Intel platforms."
readmeQualityOk: true
url: "https://github.com/v1k22/xpu-serve"
language: "C++"
languages: ["C++"]
languagePcts: [96]
stars: 22
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-11-06T19:00:51Z"
lastCommitAt: "2026-12-13T19:19:54Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 31
maintainers: ["v1k22"]
openGraphImageUrl: "https://opengraph.githubassets.com/53fe21f50dbddd713ff094b776971815baa8497d264461202aa95aeecd14c1e2/v1k22/xpu-serve"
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

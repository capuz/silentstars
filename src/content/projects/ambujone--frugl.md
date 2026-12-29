---
repo: "ambujone/frugl"
name: "frugl"
description: "Train your own AI model on your laptop. No cloud GPU and no API key. A programming language and compiler for training LLMs."
readmeQualityOk: true
url: "https://github.com/ambujone/frugl"
homepage: "https://ambujone.github.io/frugl/"
language: "Rust"
languages: ["Rust"]
languagePcts: [86]
topics: ["compiler", "deep-learning", "from-scratch", "llm", "machine-learning", "rust", "transformer", "webassembly", "programming-language", "llama"]
stars: 20
forks: 2
openIssues: 5
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-04T04:19:06Z"
lastCommitAt: "2026-12-29T15:46:48Z"
lastReleaseAt: "2026-12-12T03:01:00Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 42
maintainers: ["ambujone"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1483011569/fd82b37f-143b-463e-a920-fec43ef519ab"
discussionCount: 0
---

# <img src="https://raw.githubusercontent.com/ambujone/frugl/HEAD/docs/favicon.svg" height="48" align="absmiddle" alt=""> frugl

### Build an AI that you own

**Run Qwen4 with 35 billion parameters on one 16 GB GPU at 36 tokens a second.** frugl is a
programming language and compiler for training and running LLMs. It writes C, CUDA and Metal
and plans every buffer before the run. You know a model fits before you start. Then you teach
a model your work and it answers on your computer. No bill comes for a call.
[See the test](https://github.com/ambujone/frugl/blob/main/bench/expert-cache/MARKS.md#result-of-part-3-pass)
or [copy the command](https://github.com/ambujone/frugl/blob/HEAD/docs/newest-models.md#talk-to-35-billion-parameters-on-one-16-gb-gpu).

**Teach your own AI in 4 to 6 minutes on a Mac.** It learns to sort customer reviews from 60
examples. Then it sorts your list with one text on each line of `new.txt`:

```
brew install ambujone/tap/frugl
curl -fLO https://ambujone.github.io/frugl/own-your-ai/reviews.csv
frugl new reviews.csv --job labels -o reviews
frugl train reviews
echo "The food was cold and nobody said sorry." > new.txt
frugl predict reviews new.txt
```

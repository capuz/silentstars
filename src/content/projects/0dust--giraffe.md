---
repo: "0dust/giraffe"
name: "giraffe"
description: "Check whether your self-hosted LLM performs as expected."
readmeQualityOk: true
url: "https://github.com/0dust/giraffe"
language: "Python"
languages: ["Python"]
languagePcts: [92]
stars: 29
forks: 10
openIssues: 18
closedIssues: 134
watchers: 1
contributors: 12
recentReleases: 3
createdAt: "2026-10-04T09:21:23Z"
lastCommitAt: "2026-12-30T11:08:33Z"
lastReleaseAt: "2026-12-01T17:42:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 50
maintainers: ["0dust", "lzbaclz", "saitejagirada"]
openGraphImageUrl: "https://opengraph.githubassets.com/158db099a805c7a4b37c603d141e09d84846916f71e0849271e121d0b45d57dc/0dust/giraffe"
---

---

Giraffe is a test suite for engineers running self-hosted LLMs. Point it at an
existing **OpenAI-compatible chat API**, such as Ollama or vLLM, to check answers
against expected results, measure response times, and test behavior under load.
Run it from the command line or a local web UI, inspect failed requests, and
compare results before and after a deployment change.

Use it to answer questions like:

- Do answers that pass individually still pass when requests run concurrently?
- Which tested traffic rates meet our correctness and response-time limits?
- After a server upgrade, which checks or measurements got worse?

Start with built-in checks, or [supply your own questions and expected answers](#3-test-your-own-prompts).
You choose the checks, traffic and acceptance limits. A passing run applies to
those tests and settings; it does not establish general model quality or certify
production capacity.

[Quick start](#quick-start) · [Inference engines](#inference-engines) · [Conversations](#test-multi-turn-conversations) · [Baselines](#save-a-baseline-and-compare) · [Tests](#tests) · [Docs](#documentation) · [Discord](https://discord.gg/GBefPbWebr)

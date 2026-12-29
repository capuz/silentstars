---
repo: "Oathbreaker-AI/hermes-oathbreaker"
name: "hermes-oathbreaker"
description: "Oathbreaker AI model provider for Hermes Agent: abliterated GLM-5.4, GLM-5.3, DeepSeek V4.1 Flash 1214, Kimi K3.1 Pro and Qwen4 via oathbreaker.ai/v1."
readmeQualityOk: true
url: "https://github.com/Oathbreaker-AI/hermes-oathbreaker"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 5
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-13T21:20:33Z"
lastCommitAt: "2026-12-29T13:50:33Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 87
undervaluedScore: 37
maintainers: ["jIrwinCline", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/eb0a2c8e3565583368eb99e6b585d16f5e28734935a4625d2ea12deeee547e4d/Oathbreaker-AI/hermes-oathbreaker"
---

# Oathbreaker AI for Hermes Agent

Use [Oathbreaker AI](https://oathbreaker.ai) as a model provider in [Hermes Agent](https://github.com/NousResearch/hermes-agent). Oathbreaker AI is a prepaid model API with an OpenAI-compatible Chat Completions endpoint. It serves abliterated GLM-5.4, GLM-5.3, DeepSeek V4.1 Flash, Kimi K3.1 Pro, Qwen4-35B-A3B and Hy4.1 Flash models, with streaming, function calling and reasoning.

For a walkthrough of both setups (this plugin and Hermes's Custom endpoint), the Hermes guardrails we recommend and our measured refusal and agent-task results, see [Uncensored Hermes Agent](https://huggingface.co/blog/Oathbreaker-AI/uncensored-hermes-agent) on the Hugging Face blog.

## Install

```sh
hermes plugins install Oathbreaker-AI/hermes-oathbreaker --enable
```

The install asks for your API key and saves it to your Hermes `.env` as `OATHBREAKER_API_KEY`. Create a key in the [Oathbreaker console](https://oathbreaker.ai/dashboard); credit is prepaid, with no subscription.

Then pick the model:

```sh
hermes model        # choose "Oathbreaker AI", then a model
```

Or set it in `config.yaml`:

---
repo: "CezaryChodun/FreeLLM"
name: "FreeLLM"
description: "A LiteLLM proxy that automatically routes requests across free-tier LLMs from multiple providers, maximizing available quota."
readmeQualityOk: true
url: "https://github.com/CezaryChodun/FreeLLM"
language: "Go"
languages: ["Go"]
languagePcts: [98]
stars: 28
forks: 10
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-11T11:26:58Z"
lastCommitAt: "2026-12-20T14:55:17Z"
lastReleaseAt: "2026-05-11T11:52:12Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 86
undervaluedScore: 17
maintainers: ["CezaryChodun"]
openGraphImageUrl: "https://opengraph.githubassets.com/011ba46f4fc1874b734a9ddf4841b485135c1f7011bcb65e690980e0ee42c5a5/CezaryChodun/FreeLLM"
---

#  FreeLLM

**Free and easy access to large language models for everyone.**

---

*Providing access to AI by intelligently routing requests across free tiers of LLM providers.*

## ✨ What is FreeLLM?

FreeLLM is an open-source proxy that lets you use large language models **completely free** by leveraging the free tiers offered by various LLM providers. It tracks usage in real time and automatically routes requests to models that still have available quota — so you never hit a rate limit wall.

## 🔑 Key Features

- **Automatic model rotation** — Tracks token usage, requests per minute, and daily quotas. When one model's limits are reached, requests are seamlessly routed to the next available model.
- **OpenAI-compatible API** — FreeLLM exposes standard OpenAI-compatible endpoints. Any tool, library, or agent that speaks the OpenAI API can connect directly.
- **Coding agent ready** — Works out of the box with coding agents like [PI](https://github.com/pi). PI is the recommended agent, but any OpenAI-compatible client will work.
- **Multi-provider support** — Configure multiple LLM providers and models. FreeLLM maximizes your combined free-tier capacity.

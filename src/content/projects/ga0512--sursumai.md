---
repo: "Ga0512/SursumAI"
name: "SursumAI"
description: "Self-hosting to serve open-weight models and custom models"
readmeQualityOk: true
url: "https://github.com/Ga0512/SursumAI"
language: "Python"
languages: ["Python"]
languagePcts: [63]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-08-10T13:29:23Z"
lastCommitAt: "2026-12-01T11:57:20Z"
lastReleaseAt: "2026-09-17T13:17:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 76
undervaluedScore: 53
maintainers: ["Ga0512"]
openGraphImageUrl: "https://opengraph.githubassets.com/7dac1112b721797cdf8d0f02b36011b2ceaaa29d36fdb8db7d080510b6e4381e/Ga0512/SursumAI"
---

# SursumAI — Self-Hosting Models

> Your model. Your machine. Your URL.

SursumAI runs **open-source AI models on your own machine** and gives you an
OpenAI-compatible URL to use — all through a web interface. No terminal,
Docker, Python, or GPU knowledge needed to get started.

Pick a model, click **Deploy**, and any OpenAI-compatible app can talk to it.

---

## Quick start

```bash
# 1. install (WSL on Windows, Terminal on Linux/macOS)
curl -fsSL https://github.com/Ga0512/SursumAI/raw/v1.0.30/install.sh | bash

# 2. the browser opens at http://localhost:3000 — create an account,
#    click "+ New", pick a model, click Deploy

# 3. create an API key under "API keys", then use it from anywhere:
```

```python
from openai import OpenAI

client = OpenAI(base_url="http://localhost:8001/v1", api_key="sk-sursum-...")

resp = client.chat.completions.create(
    model="Qwen/Qwen3-0.6B-GGUF",
    messages=[{"role": "user", "content": "Hello!"}],
)
print(resp.choices[0].message.content)
```

That's the whole product: one URL, one key, and the model name.

---

## Screenshots

Real deployments on a 6 GB NVIDIA GPU — Qwen3-0.6B and Qwen3-1.7B, live.

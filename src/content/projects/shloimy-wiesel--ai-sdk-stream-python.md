---
repo: "shloimy-wiesel/ai-sdk-stream-python"
name: "ai-sdk-stream-python"
description: "Vercel AI SDK v6 UIMessageStream backends for Python - typed events, auto-managed lifecycle."
readmeQualityOk: true
url: "https://github.com/shloimy-wiesel/ai-sdk-stream-python"
homepage: "https://ai-sdk-stream-python.vercel.app"
language: "Python"
languages: ["Python"]
languagePcts: [80]
topics: ["ai-sdk-v6", "streaming-protocol"]
stars: 12
forks: 2
openIssues: 21
closedIssues: 28
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-03-10T00:03:09Z"
lastCommitAt: "2026-12-27T16:46:23Z"
lastReleaseAt: "2026-03-23T08:07:23Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 64
undervaluedScore: 33
maintainers: ["shloimy-wiesel"]
openGraphImageUrl: "https://opengraph.githubassets.com/2f8b98477691cc8d5df7819ceb5e097123135b43dcba60e079264c18d9f4f1e4/shloimy-wiesel/ai-sdk-stream-python"
---

# ai-sdk-stream-python

A Python library for building [Vercel AI SDK v6](https://sdk.vercel.ai/) **UIMessageStream**-compatible streaming backends.

## Installation

```bash
pip install ai-sdk-stream-python
```

**Inspired by [llama-index-workflows](https://docs.llamaindex.ai/en/stable/module_guides/workflow/)** — the same idea of a `Context` object that holds shared state and can write events to a stream, applied to the Vercel AI SDK wire protocol.

---

## Concept

Normally you have to manually yield raw SSE strings and track protocol ordering yourself:

```python
# Before — error-prone, no type safety, no shared state
yield "data: " + json.dumps({"type": "start", "messageId": id}) + "\n\n"
yield "data: " + json.dumps({"type": "start-step"}) + "\n\n"
yield "data: " + json.dumps({"type": "text-start", "id": part_id}) + "\n\n"
for chunk in llm.stream():
    yield "data: " + json.dumps({"type": "text-delta", "id": part_id, "delta": chunk}) + "\n\n"
# ... remember to close every part and step ...
yield "data: [DONE]\n\n"
```

With `StreamContext` and `ctx.run()`:

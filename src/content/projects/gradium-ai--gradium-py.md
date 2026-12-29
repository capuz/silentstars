---
repo: "gradium-ai/gradium-py"
name: "gradium-py"
description: "Python client for the Gradium Voice AI api."
readmeQualityOk: true
url: "https://github.com/gradium-ai/gradium-py"
language: "Python"
languages: ["Python"]
languagePcts: [96]
stars: 36
forks: 5
openIssues: 3
closedIssues: 1
watchers: 0
contributors: 11
recentReleases: 3
createdAt: "2025-12-02T08:28:51Z"
lastCommitAt: "2026-12-29T13:51:16Z"
lastReleaseAt: "2026-12-21T17:09:32Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 74
undervaluedScore: 55
maintainers: ["nvizzari", "LaurentMazare", "maximeGradium"]
openGraphImageUrl: "https://opengraph.githubassets.com/985a2afa32388ac785d99259001fd0c7dc02bff38b46441b18c02be2bb66b0d9/gradium-ai/gradium-py"
---

# Gradium Python Client

Python client library for the [Gradium Voice AI API](https://gradium.ai):
text-to-speech, speech-to-text, speech-to-speech, voices and usage. The full
documentation is at [docs.gradium.ai](https://docs.gradium.ai).

## Two layers

The `gradium` package has two layers.

| Import | What it is |
| :--- | :--- |
| `gradium` | The client most applications want. Buffered, streamed and realtime speech requests, audio as bytes or NumPy arrays, errors as exceptions, and the `gradium` command. |
| `gradium.api` | A thin layer over the HTTP and WebSocket API: one method per endpoint, one dataclass per message, the names and fields of the API reference. Validates nothing and keeps no state. |

Use `gradium` unless you want to see and control exactly what goes over the
wire, for instance to build your own client on top. `GradiumClient` is built
on `gradium.api` and exposes its API client as `client.api`, so you never have
to choose upfront: every endpoint `GradiumClient` does not wrap is one
attribute away.

## Installation

```bash
pip install gradium
```

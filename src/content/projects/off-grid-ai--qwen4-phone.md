---
repo: "off-grid-ai/qwen4-phone"
name: "qwen4-phone"
description: "Turn the old Android phone in your drawer into your own private AI. Your coding agent sets up Qwen4-35B on it for you, and you can use it from anywhere. About 12 tokens a second on code on a 2020 phone, with no subscription and no cloud."
readmeQualityOk: true
url: "https://github.com/off-grid-ai/qwen4-phone"
homepage: "https://huggingface.co/off-grid-ai/qwen4-35b-a3b-phone"
language: "C"
languages: ["C"]
languagePcts: [86]
topics: ["android", "coding-agent", "edge-ai", "llm", "local-llm", "mixture-of-experts", "offline-ai", "on-device-ai", "quantization", "qwen"]
stars: 19
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-13T07:54:08Z"
lastCommitAt: "2026-12-14T10:03:40Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 27
maintainers: ["alichherawalla"]
openGraphImageUrl: "https://opengraph.githubassets.com/cd03ba9aaa350cd37fd9f0e01e862ca290c4cfffeb0290920a7cf433141046b3/off-grid-ai/qwen4-phone"
---

# Turn the old phone in your drawer into your own private AI

Run Qwen4-35B, a 35-billion-parameter model, on an Android phone you already own, and use it from your laptop or anywhere else.
No subscription and no per-token bill.

**On a 2020 OnePlus Nord it writes about 12 tokens a second on code**, and it picks the same answer as the full model
87% of the time on text it never saw in tuning. All of that runs on the phone's own chip, with no GPU and no cloud.

You don't set any of it up by hand. Open your coding agent in this repo, plug in your phone and say:

> This is my phone. Get Qwen4 running on it.

## What your agent does for you

Any coding agent that can run a shell works, like Claude Code or Codex. It follows [AGENTS.md](https://github.com/off-grid-ai/qwen4-phone/blob/HEAD/AGENTS.md) and takes you
from a phone in a drawer to an AI you can talk to from anywhere:

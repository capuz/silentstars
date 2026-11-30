---
repo: "deapi-ai/skills"
name: "skills"
description: "Agent skills for deAPI: images, video, speech, music, transcription, OCR, embeddings - via native API, MCP or OpenAI-compatible API. Formerly claude-code-skills."
readmeQualityOk: true
url: "https://github.com/deapi-ai/skills"
homepage: "https://deapi.ai"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["ai-tools", "claude-code", "cursor", "text-to-image", "text-to-speech", "text-to-video", "transcription"]
stars: 22
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 2
createdAt: "2026-02-03T08:36:30Z"
lastCommitAt: "2026-11-30T19:29:11Z"
lastReleaseAt: "2026-11-30T19:29:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 73
undervaluedScore: 49
maintainers: ["dawidope", "adampachowicz"]
openGraphImageUrl: "https://opengraph.githubassets.com/b370c0e646ced0350a4e91d45f4b400bad116330938114df6f5831c25e480cf7/deapi-ai/skills"
---

# deAPI Skills

Agent skills for [deAPI](https://deapi.ai). With them an AI agent can transcribe recordings and
video links, generate and edit images, create speech, music and video, read text from images,
remove backgrounds, upscale and compute embeddings, and help developers build all of this into
their own apps.

The skills follow the [agentskills.io](https://agentskills.io) open standard, so the same folder
works in Claude Code, Codex, Cursor, Hermes Agent, OpenClaw, Goose, OpenCode, GitHub Copilot and
other agents that support skills.

## Quick start

```bash
export DEAPI_API_KEY="sk-dp-..."      # create a key at https://app.deapi.ai/settings/api-keys
npx skills add deapi-ai/skills        # or see "Install" below for your agent
```

Then ask your agent, for example:

- "Transcribe this YouTube video, it's in English: https://www.youtube.com/watch?v=..."
- "Generate a 1024x768 image of a red fox in studio light"
- "Read this text aloud in my voice, the sample is voice.wav"
- "How do I verify a deAPI webhook signature in Node?"

Every paid job is priced first, for free, and the agent stops and asks you when the price is
above your limit (0.25 USD per job by default).

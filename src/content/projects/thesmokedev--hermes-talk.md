---
repo: "TheSmokeDev/hermes-talk"
name: "hermes-talk"
description: "Hermes Talk: realtime duplex voice for Hermes Agent. Rides your ChatGPT or X Premium subscription, no API key needed. OpenAI, Grok, Gemini. Terminal, Discord, dashboard."
readmeQualityOk: true
url: "https://github.com/TheSmokeDev/hermes-talk"
homepage: "https://pypi.org/project/hermes-talk/"
language: "Python"
languages: ["Python"]
languagePcts: [94]
topics: ["agent-orchestration", "ai-agents", "chatgpt", "codex-cli", "discord", "hermes-agent", "multi-agent", "openai-realtime", "python", "realtime-api"]
stars: 224
forks: 42
openIssues: 5
closedIssues: 80
watchers: 2
contributors: 19
recentReleases: 0
createdAt: "2026-08-02T13:10:51Z"
lastCommitAt: "2026-12-28T14:30:35Z"
lastReleaseAt: "2026-09-10T04:23:00Z"
status: "thriving"
tags: []
healthScore: 96
undervaluedScore: 31
maintainers: ["TheSmokeDev", "tancou", "Akm0d"]
openGraphImageUrl: "https://opengraph.githubassets.com/08e64d28bcbe7e1f5a3091c06d7ce2979540d8e84a533e31e22e0ecb1619de24/TheSmokeDev/hermes-talk"
discussionCount: 13
---

# Hermes Talk

**Realtime voice for Hermes Agent. Press Talk, say what you need, and cut in whenever you like. Your agent keeps using its real tools while you talk.**

Hermes Talk is a plugin for [Hermes Agent](https://github.com/NousResearch/hermes-agent)
that turns it into something you can talk to. You speak, it answers out loud, and
you can interrupt it mid-sentence. While you talk it calls the agent's own tools,
hands longer jobs to background agents, and tells you how they went when they finish.

It runs in the terminal (`hermes talk`), in a Discord voice channel (`/talk join`),
in the Hermes dashboard **Talk** tab, and in [Hermes Desktop](https://github.com/TheSmokeDev/hermes-talk/blob/HEAD/docs/DESKTOP.md).

**No extra API bill on the main lanes.** OpenAI Realtime runs on the ChatGPT
subscription you already have (sign in once with `codex login`), and Grok Voice
runs on your X Premium or SuperGrok login. Gemini Live uses a free AI Studio key
(`GEMINI_API_KEY`). The `local` lane runs on your own model server with no key at all.
Prefer API keys? Those work too.

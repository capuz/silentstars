---
repo: "pairzhq/pairz"
name: "pairz"
description: "The open-source runtime that makes your app usable by people, your own agents and their assistants."
readmeQualityOk: true
url: "https://github.com/pairzhq/pairz"
homepage: "https://copilotz.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["agent-framework", "ai-agents", "deno", "llm", "mcp", "model-context-protocol", "nodejs", "runtime", "typescript"]
stars: 5
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2025-07-31T19:09:19Z"
lastCommitAt: "2026-12-09T17:14:10Z"
lastReleaseAt: "2026-10-31T03:58:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 77
maintainers: ["vfssantos"]
openGraphImageUrl: "https://opengraph.githubassets.com/5707e3ea5613825eeda407c5f93a5627f2c589ee5a37b3450229ec6bdb392208/pairzhq/pairz"
---

# Pairz

One app, for people and for AI.

People now act through AI assistants and agents, not only through the screens you build. Today that
means building your app for people, then bolting on a bot, an MCP server and a ChatGPT app. Each is
its own codebase, with its own idea of who's asking and what they may touch. With Pairz you write
the app once. People use it, and so do your own agents and everyone else's (ChatGPT, Claude, any MCP
client): the same Actions, the same rules, one record of who did what for whom.

## One app, 3 callers

Here is a small booking app, in one file. Its one Action, `booking.make`, has 3 callers. Ana, a
person, calls it herself. The app's own agent calls it for her. An assistant from outside calls it
over MCP. The agent thinks with an OpenAI model, so the file needs an `OPENAI_API_KEY`, but the MCP
call needs no model.

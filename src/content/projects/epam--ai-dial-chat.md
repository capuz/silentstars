---
repo: "epam/ai-dial-chat"
name: "ai-dial-chat"
description: "A default UI for AI DIAL"
readmeQualityOk: true
url: "https://github.com/epam/ai-dial-chat"
homepage: "https://chat.dialx.ai"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["ai-dial", "llm"]
stars: 500
forks: 64
openIssues: 75
closedIssues: 4288
watchers: 14
contributors: 63
recentReleases: 0
createdAt: "2023-09-07T09:11:16Z"
lastCommitAt: "2026-12-16T14:07:30Z"
lastReleaseAt: "2023-11-03T15:22:52Z"
status: "thriving"
tags: []
healthScore: 99
undervaluedScore: 38
maintainers: ["PolinaGurinovich97", "Alexander-Kezik", "valerydluski"]
openGraphImageUrl: "https://opengraph.githubassets.com/a718770c003084a6f02fc468cd7f9b1a3d0c36536d3a1109f441cf4f0e2cee4a/epam/ai-dial-chat"
discussionCount: 2
---

# AI DIAL Chat

A modern full-stack chat application built with Nx monorepo, featuring a React frontend and NestJS backend with DIAL Core integration.

## This is the new DIAL Chat

DIAL Chat has been rewritten from the ground up — new UI, new architecture,
new package layout.

- **New UI.** Every surface was redesigned.
- **Built out of libraries, not one monolith.** The interface is composed from
  the packages in [`libs/`](#libraries) — the composer, the message list, the
  catalog, the sidebar, the panels, and more. Each one takes its data, strings,
  and behaviour through props, so you can restyle it, rearrange it, or swap a
  piece out without forking the app. See [Libraries](#libraries) and
  [Theme Customization](https://github.com/epam/ai-dial-chat/blob/HEAD/docs/theme-customization.md).
- **A backend-for-frontend.** The frontend no longer talks to DIAL Core
  directly; `apps/chat-api` owns authentication, configuration, and every
  upstream call.

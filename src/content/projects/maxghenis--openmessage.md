---
repo: "MaxGhenis/openmessage"
name: "openmessage"
description: "Local-first Google Messages + WhatsApp inbox for Mac, web, and MCP."
readmeQualityOk: true
url: "https://github.com/MaxGhenis/openmessage"
homepage: "https://openmessage.ai"
language: "Go"
languages: ["Go"]
languagePcts: [84]
topics: ["golang", "google-messages", "local-first", "macos", "mcp", "rcs", "sms", "sqlite", "swift", "whatsapp"]
stars: 80
forks: 46
openIssues: 57
closedIssues: 35
watchers: 3
contributors: 9
recentReleases: 0
createdAt: "2026-02-07T01:28:54Z"
lastCommitAt: "2026-12-16T02:12:42Z"
lastReleaseAt: "2026-04-21T11:05:21Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 81
undervaluedScore: 44
maintainers: ["MaxGhenis", "jonathan-backer", "aaymeloglu"]
openGraphImageUrl: "https://opengraph.githubassets.com/2dcdc314ccad642ebf7c65d2699206e8c9e9b7909cbc9b8fc75b5b766899119e/MaxGhenis/openmessage"
---

# OpenMessage

OpenMessage is a local-first messaging workspace for Google Messages, WhatsApp, and Signal. Use it from the native macOS app, the localhost web UI, or any MCP-compatible client.

Built on [mautrix/gmessages](https://github.com/mautrix/gmessages) (libgm) for the Google Messages protocol and [mcp-go](https://github.com/mark3labs/mcp-go) for the MCP server.

## What it does

- **Google Messages for Mac** — pair your Android phone and read/send SMS + RCS locally
- **Live WhatsApp support** — link WhatsApp as a live companion device on your machine
- **Live Signal support** — link Signal locally and keep its threads in the same inbox
- **One local inbox** — search, route-aware threads, favorites, media, reactions, drafts, scheduled sends, and grouped contacts
- **Rich compose** — text, media, GIFs, drag/drop attachments, link previews, replies, forwards, and browser-side queued sends while a route reconnects
- **macOS app + PWA web UI** — native wrapper with notifications and contact photos, plus an installable localhost UI
- **MCP-ready** — expose the same local inbox to Claude Code and other MCP clients over stdio, Streamable HTTP, or SSE

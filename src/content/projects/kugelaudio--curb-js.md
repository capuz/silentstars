---
repo: "Kugelaudio/curb.js"
name: "curb.js"
description: "Voice agents your coding agent can build and improve."
readmeQualityOk: true
url: "https://github.com/Kugelaudio/curb.js"
homepage: "https://curbjs.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
topics: ["ai-agents", "conversational-ai", "livekit", "llm", "react", "speech-to-text", "text-to-speech", "typescript", "voice-agents", "voice-ai"]
stars: 15
forks: 3
openIssues: 2
closedIssues: 3
watchers: 1
contributors: 6
recentReleases: 10
createdAt: "2026-10-29T17:25:07Z"
lastCommitAt: "2026-12-29T13:46:58Z"
lastReleaseAt: "2026-11-15T12:24:44Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 54
maintainers: ["kajode", "alx-net", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1485e309924433150d24bd42b2b0f2fcf35b4560d0de3da243c0f35230da8e6a/Kugelaudio/curb.js"
discussionCount: 0
---

## Quickstart

You need Node.js 22.12 or newer, on Linux, macOS, or Windows.

```bash
npm create curb.js my-agent
cd my-agent
npx curb login         # sign in once in the browser
npm run dev            # open http://127.0.0.1:4000
```

`npm run dev` opens the **preview**, where you talk to your agent: type, or press **Start call**
and speak. The starter agent is **Juno**, a personal assistant. Ask her "how does this work?",
then make `src/agent/agent.tsx` your own, or open the folder in Claude Code or Cursor and
describe the agent you want.

### Optional CLI exception reporting

Set `CURB_POSTHOG_KEY` to a PostHog project ingestion key to report unexpected CLI
failures. Use `CURB_POSTHOG_HOST` for a different HTTPS ingestion endpoint. The
default is the PostHog EU endpoint. Reports contain the command name, a generic
error type, and available framework stack locations. Raw error messages and
local paths stay on the machine. Set `CURB_POSTHOG_CAPTURE_EXCEPTIONS=off` to disable
reporting even when a key is configured.

## What an agent looks like

A receptionist for a bike workshop, in `src/agent/agent.tsx`:

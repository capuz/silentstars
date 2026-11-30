---
repo: "victornoleto/spielbot"
name: "spielbot"
description: "Lights, camera, agent: a framework that lets a coding agent produce narrated product videos end to end."
readmeQualityOk: true
url: "https://github.com/victornoleto/spielbot"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [81]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-05T17:20:58Z"
lastCommitAt: "2026-11-30T12:34:34Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 27
maintainers: ["victornoleto"]
openGraphImageUrl: "https://opengraph.githubassets.com/32e1674a98a91252f1fe12bd161535f9b34843df3cc0fc4b4ba7c08272f8308b/victornoleto/spielbot"
---

# spielbot

https://github.com/user-attachments/assets/34bf80a0-d3d7-4b54-90f3-6c02a36a0866

**Lights, camera, agent.** spielbot is a framework that lets a coding agent produce narrated product videos end to
end. You open this repository in your agent (Claude Code, Codex, OpenCode or any harness that reads `AGENTS.md`),
describe the video you want, and the agent runs the production. It interviews you, writes the script, generates
the voice, records your web app with a headless browser, adds chapters, captions and music, and renders a 1080p MP4.

You talk; the agent directs; the toolkit does the mechanical work.

## Quick start

```bash
git clone <this-repository-url> spielbot
cd spielbot
bin/spielbot doctor --fix      # checks the toolchain and installs what it can
claude                         # or: codex, opencode, …
```

Then ask for the video in plain words:

```
> Make a 3-minute video showing how a new customer signs up in my app at http://localhost:3000
> Make a 5-minute video in Brazilian Portuguese explaining the reports module of my system
> Make a 1-minute animated explainer (no app) about how our pricing works
```

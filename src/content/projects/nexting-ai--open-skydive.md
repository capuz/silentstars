---
repo: "Nexting-ai/open-skydive"
name: "open-skydive"
description: "Bring Skydive to Any AI Agent. An independent, open-source alternative to OpenAI Skydive for Mac with local OCR, voice control and interruptible computer use. External agent support is planned."
readmeQualityOk: true
url: "https://github.com/Nexting-ai/open-skydive"
homepage: "https://nexting-ai.github.io/open-skydive/"
language: "Swift"
languages: ["Swift"]
languagePcts: [95]
topics: ["ai-assistant", "computer-use", "computer-use-agent", "desktop-agent", "desktop-automation", "gui-agent", "local-first", "macos", "ocr", "openai-skydive"]
stars: 18
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-12-15T04:31:37Z"
lastCommitAt: "2026-12-15T17:00:02Z"
lastReleaseAt: "2026-12-15T11:46:51Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 39
maintainers: ["ericshang98"]
openGraphImageUrl: "https://opengraph.githubassets.com/6c2a492abc11e1554ef4f4185406f45194ce332f62fa3fb55c3ce43ae52fe66a/Nexting-ai/open-skydive"
---

OpenSkydive is an open-source **voice and computer-use harness for the agent you already use**. Our goal is to make controlling a Mac with any agent feel as natural as talking to Skydive. Pick a [Codex or Claude Code conversation](https://github.com/Nexting-ai/open-skydive/blob/HEAD/docs/session-link.md), speak, and change direction while it works. [Connect another agent](https://github.com/Nexting-ai/open-skydive/blob/HEAD/docs/agent.md) through MCP or ACP.

OpenSkydive captures speech, passes it to the selected agent in a format it accepts, and handles screen access and input on the Mac. Your agent keeps its conversation and does the reasoning. No second language model is required.

## Quick start

Requires macOS 14+, Swift 6 and the macOS SDK.

```bash
git clone https://github.com/Nexting-ai/open-skydive.git &&
cd open-skydive &&
Support/build-app && open .build/OpenSkydive.app
```

1. On the floating bar, click **Choose agent or session** → **New chat** beside Codex or Claude Code.
2. Tap the mic and say **“Open my browser.”** OpenSkydive sends commands when you pause. Say **“Stop”** to finish.

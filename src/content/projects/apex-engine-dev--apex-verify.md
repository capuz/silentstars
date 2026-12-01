---
repo: "apex-engine-dev/apex-verify"
name: "apex-verify"
description: "Catch AI code changes that pass your tests but are wrong. A different model writes the missing checks, proves they can fail, and answers ready / not ready with evidence. CLI, Claude Code and Gemini CLI hooks, GitHub Action."
readmeQualityOk: true
url: "https://github.com/apex-engine-dev/apex-verify"
homepage: "https://dev.to/amit_spitzer/are-ai-written-tests-really-tests-what-the-research-says-and-what-happened-when-we-tested-it-4ph5"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [92]
topics: ["ai-coding", "code-verification", "claude-code", "mcp", "github-action", "quality-gate", "ai-agents", "testing", "llm", "agentic-coding"]
stars: 5
forks: 1
openIssues: 8
closedIssues: 22
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-11-22T11:33:34Z"
lastCommitAt: "2026-12-01T11:57:05Z"
lastReleaseAt: "2026-11-25T08:57:23Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 65
maintainers: ["apex-engine-dev"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1467493234/f4f43a04-3de9-468d-9722-c5b77a3e996e"
discussionCount: 1
---

**Try it in 5 seconds** (no key, no project):

```sh
npx --yes https://github.com/apex-engine-dev/apex-verify/releases/download/v0.3.8/apex-verify-0.3.8.tgz verify --demo
```

## The proof

| On 200 AI-written changes to 23 real libraries | The project's tests | **Apex verify** |
|---|---|---|
| Wrong changes caught | 85 of 107 | **107 of 107** |
| "Ready" verdicts that were right | (never says ready) | **66 of 66** |
| Good changes blocked | 10 of 93 | 17 of 93 (12 were real bugs the hidden tests missed) |

## Run it on your project

```sh
cd your-project
npx --yes https://github.com/apex-engine-dev/apex-verify/releases/download/v0.3.8/apex-verify-0.3.8.tgz verify "what you asked the AI to do"
```

- **No key:** uses your signed-in **Claude Code** or **Gemini CLI**. Or any API key.
- **Languages:** JS/TS, Python, Go, Rust, C/C++, C#, plus docs and config.
- **Safe:** runs on a copy, in a sandbox. Exits `0` ready, `1` not ready, `3` unknown.
- **Everywhere:** Claude Code plugin, GitHub Action, Gemini CLI hook, MCP ([setup](#put-it-where-the-change-happens)).

---
repo: "AryanPatelx/free-model-aggregator"
name: "free-model-aggregator"
description: "Translate chat requests offline, compare model capabilities and route text prompts through Ollama or OpenRouter with explicit fallback."
readmeQualityOk: true
url: "https://github.com/AryanPatelx/free-model-aggregator"
homepage: "https://aryanpatelx.github.io/free-model-aggregator/"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [59, 41]
topics: ["ai-agents", "makefun", "anthropic", "cli", "gemini", "good-first-issue", "llm", "nodejs", "openai", "typescript"]
stars: 1
forks: 16
openIssues: 10
closedIssues: 33
watchers: 0
contributors: 17
recentReleases: 2
createdAt: "2026-11-14T08:21:55Z"
lastCommitAt: "2026-12-24T12:23:04Z"
lastReleaseAt: "2026-12-21T13:16:31Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 92
undervaluedScore: 88
maintainers: ["AryanPatelx", "EwertonLealBR", "k9ddo"]
openGraphImageUrl: "https://opengraph.githubassets.com/3a892d191a7c81898e84bd225162cec406051299d23f505a95ba1c16bf7e121c/AryanPatelx/free-model-aggregator"
promoted: true
---

# Free Model Aggregator

Convert chat requests between OpenAI, Anthropic and Gemini formats offline. Compare models by context window, tool support and image input. For live text chat, choose Ollama or OpenRouter and specify fallback models in order.

**[Try the browser converter](https://aryanpatelx.github.io/free-model-aggregator/)** · [Release downloads](https://github.com/AryanPatelx/free-model-aggregator/releases) · [Open issues](https://github.com/AryanPatelx/free-model-aggregator/issues)

## Start with a local conversion

Use Node.js 24 or newer. No runtime dependencies or keys are needed for conversion. Install the release from GitHub with npm.

```sh
npm install -g https://github.com/AryanPatelx/free-model-aggregator/releases/download/v0.2.0/free-model-aggregator-0.2.0.tgz
echo '{"messages":[{"role":"user","content":"Hello"}],"max_tokens":64}' | fma openai-to-anthropic example-model
```

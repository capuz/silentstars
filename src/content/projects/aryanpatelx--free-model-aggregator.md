---
repo: "AryanPatelx/free-model-aggregator"
name: "free-model-aggregator"
description: "Translate chat requests offline, compare model capabilities and route text prompts through Ollama or OpenRouter with explicit fallback."
readmeQualityOk: true
url: "https://github.com/AryanPatelx/free-model-aggregator"
homepage: "https://aryanpatelx.github.io/free-model-aggregator/"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [71, 29]
topics: ["ai-agents", "makefun", "anthropic", "cli", "gemini", "good-first-issue", "llm", "nodejs", "openai", "typescript"]
stars: 1
forks: 24
openIssues: 15
closedIssues: 38
watchers: 0
contributors: 21
recentReleases: 4
createdAt: "2026-11-14T08:21:55Z"
lastCommitAt: "2026-12-24T18:41:06Z"
lastReleaseAt: "2026-12-24T18:41:11Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 91
undervaluedScore: 91
maintainers: ["AryanPatelx", "EwertonLealBR", "k9ddo"]
openGraphImageUrl: "https://opengraph.githubassets.com/189b2827d00ea00bf79049fa00278daea5e0850e03ba2f905f9a053a73f3a01d/AryanPatelx/free-model-aggregator"
promoted: true
postedAt: "2026-12-24T12:45:15.280Z"
---

# Free Model Aggregator

Zero-dependency Node.js 24 toolkit for offline chat request conversion, a loopback-only streaming proxy (`fma serve`), provider health checks (`fma doctor`), and explicit multi-provider failover across local and free-tier LLM endpoints.

**[Try the offline browser playground](https://aryanpatelx.github.io/free-model-aggregator/)** · [Release downloads](https://github.com/AryanPatelx/free-model-aggregator/releases) · [Changelog](https://github.com/AryanPatelx/free-model-aggregator/blob/HEAD/CHANGELOG.md) · [Open issues](https://github.com/AryanPatelx/free-model-aggregator/issues)

## Offline Wire Converter + Playground

Convert chat requests between OpenAI, Anthropic, and Gemini formats offline with no dependencies or API keys.

```sh
# Run or install from npm (once v0.4.0 is published):
npx free-model-aggregator --help
# Or install from the GitHub release tarball fallback:
npm install -g https://github.com/AryanPatelx/free-model-aggregator/releases/download/v0.4.0/free-model-aggregator-0.4.0.tgz

echo '{"messages":[{"role":"user","content":"Hello"}],"max_tokens":64}' | fma openai-to-anthropic example-model
```

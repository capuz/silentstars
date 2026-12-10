---
repo: "ralis-ai/weir"
name: "weir"
description: "Keep your sensitive credentials out of the agents you build and your Claude Code sessions. Test any agent with planted fake keys, or see which of your real keys a Claude Code session exposed."
readmeQualityOk: true
url: "https://github.com/ralis-ai/weir"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai-agents", "ci", "agent-security", "agents", "ai", "ai-security", "canary-tokens", "data-leakage", "devsecops", "llm-security-tools"]
stars: 18
forks: 0
openIssues: 0
closedIssues: 46
watchers: 1
contributors: 5
recentReleases: 5
createdAt: "2026-08-19T13:49:57Z"
lastCommitAt: "2026-12-10T18:43:33Z"
lastReleaseAt: "2026-10-22T18:09:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 47
maintainers: ["IdoGol24"]
openGraphImageUrl: "https://opengraph.githubassets.com/114b15ca9b170be75f89880b69a9fc35ae03b7deb6411cada59504ac73e01892/ralis-ai/weir"
---

# Weir

**Catch your AI agent leaking API keys.** Agent frameworks can copy keys into traces and logs, and coding agents can read them into the model's context. Weir finds each key by its exact value, names where it went, and never prints it.

- **The agents you build:** plant fake keys where your real ones live, run the agent's own flows, and get a verdict for every place they reached: spans, logs, console output, the model, other services. Leak, clean or incomplete. It found [CVE-2026-116691](https://nvd.nist.gov/vuln/detail/cve-2026-116691) ([GHSA-j7qq-vr8c-xvw3](https://github.com/mlflow/mlflow/security/advisories/GHSA-j7qq-vr8c-xvw3)) in MLflow.
- **Your Claude Code sessions:** a status line shows which of your real keys entered the session or left in a tool call, and an optional hook strips known keys from tool results before the model reads them.

## Try it in 10 seconds

```sh
pip install weir-scan
weir canary judge --sample
```

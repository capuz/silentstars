---
repo: "hcompai/hai-agents-ts"
name: "hai-agents-ts"
description: "TypeScript SDK for H Company's Agents API"
readmeQualityOk: true
url: "https://github.com/hcompai/hai-agents-ts"
homepage: "https://hub.hcompany.ai/agents-api/introduction"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
stars: 33
forks: 1
openIssues: 4
closedIssues: 2
watchers: 0
contributors: 18
recentReleases: 0
createdAt: "2026-05-29T10:44:04Z"
lastCommitAt: "2026-12-04T19:58:18Z"
lastReleaseAt: "2026-06-25T14:52:10Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 82
undervaluedScore: 36
maintainers: ["abonneth", "hai-runtime-release[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c599a8f8450e6d2d90f521fd09a6403b0df20ba8e927c9901356dee0149a5868/hcompai/hai-agents-ts"
---

TypeScript SDK for <a href="https://hcompany.ai">H Company</a>'s <a href="https://hub.hcompany.ai/agents-api/introduction">Agents API</a>.

  &nbsp;·&nbsp;
  &nbsp;·&nbsp;
  &nbsp;·&nbsp;
  &nbsp;·&nbsp;

## Installation

```bash
npm install hai-agents
```

Node.js 18 or newer is required. Get an API key at [platform.hcompany.ai/settings/api-keys](https://platform.hcompany.ai/settings/api-keys) and export it:

```bash
export HAI_API_KEY=hk-...
```

## Quickstart

Launch the built-in `h/web-surfer-pro` agent, which ships with its own browser, and describe the task in plain language. `runSession` polls until the agent finishes and returns the final answer.

```ts
import { HaiAgentsClient } from "hai-agents";

const client = new HaiAgentsClient();

const result = await client.runSession({
  agent: "h/web-surfer-pro",
  messages: "What are the top 3 stories on Hacker News right now?",
});

console.log(result.status);
console.log(result.answer);
```

`new HaiAgentsClient()` reads `HAI_API_KEY` from the environment.

`result` is a `SessionRunResult`: `id`, `status`, `answer`, the accumulated `events`, and `finalChanges`.

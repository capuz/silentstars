---
repo: "obeli-sk/demo-stargazers"
name: "demo-stargazers"
description: "A simple Obelisk webhook endpoint and a workflow that monitors GitHub repositories."
readmeQualityOk: true
url: "https://github.com/obeli-sk/demo-stargazers"
language: "Rust"
languages: ["Rust", "JavaScript"]
languagePcts: [55, 25]
topics: ["deterministic", "durable-functions", "obelisk", "rust", "wasi", "wasm", "webhook", "workflow"]
stars: 11
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2025-01-03T18:11:57Z"
lastCommitAt: "2026-12-09T17:12:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 73
maintainers: ["tomasol", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c61afb5c418fde1e230f65c48e6d5be8b64abd110a75ddd2c1d4d75decf652ad/obeli-sk/demo-stargazers"
---

# Stargazers

A simple [Obelisk](https://github.com/obeli-sk/obelisk) webhook endpoint and a workflow
that monitors GitHub repositories. Every step is persisted and replayed during crash recovery.

## Workflow Code Example - `star-added`

```js
export default function star_added(login, repo) {
    // 1. Persist the user giving a star to the project.
    const description = addStarGetDescription(login, repo);
    if (description != null) return;
    // 2. Fetch the account info from GitHub.
    const info = accountInfo(login);
    // 3. Fetch the prompt from the database, using the first model the LLM endpoint offers.
    const settingsJson = withModelAndApi(getSettingsJson());
    // 4. Generate the user's description.
    const generated = llmRespond(info, settingsJson);
    // 5. Persist the generated description.
    updateUserDescription(login, generated);
}
```

Here is the complete [workflow source](https://github.com/obeli-sk/demo-stargazers/blob/HEAD/src/workflow/star-added.js); its signature is declared in
[deployment.toml](https://github.com/obeli-sk/demo-stargazers/blob/HEAD/deployment.toml).

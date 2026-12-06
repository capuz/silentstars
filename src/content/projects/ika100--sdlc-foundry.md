---
repo: "ika100/sdlc-foundry"
name: "sdlc-foundry"
description: "An agentic SDLC platform: Claude Code agents, slash commands and Copier templates from idea to Kubernetes (GitOps, secrets, Postgres, OpenTelemetry, Kyverno)."
readmeQualityOk: true
url: "https://github.com/ika100/sdlc-foundry"
homepage: "https://ika100.github.io/sdlc-foundry/"
language: "Python"
languages: ["Python"]
languagePcts: [91]
topics: ["argocd", "claude-code", "claude-code-plugin", "copier", "devbox", "gitops", "kubernetes", "kyverno", "opentelemetry", "platform-engineering"]
stars: 8
forks: 2
openIssues: 16
closedIssues: 435
watchers: 0
contributors: 4
recentReleases: 2
createdAt: "2026-05-19T07:33:18Z"
lastCommitAt: "2026-12-06T12:24:15Z"
lastReleaseAt: "2026-10-06T21:50:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 67
maintainers: ["ika100", "dependabot[bot]", "jay23606"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1243269922/812cc878-ae1e-497e-8bda-0d40dd0bc4a5"
discussionCount: 0
---

Claude Code agents, slash commands and Copier templates that take your idea to "running in Kubernetes via GitOps".

*A real local run on sdlc-foundry 5.30.0 (2026-11-29), in `~/work` with the owner `demo-org`: about 5 minutes from a manifest to two [components](https://github.com/ika100/sdlc-foundry/blob/HEAD/docs/GLOSSARY.md#component) answering in dev, with every wait cut. Steps that need GitHub (CI, Argo CD, `/component:ship`) are manual and not recorded; [Watch a real run](https://ika100.github.io/sdlc-foundry/get-started/watch-a-run/) walks through each step.*

You describe what you want in Claude Code. sdlc-foundry then does the rest:

- It scaffolds the repositories: Python, Java, Go, TypeScript, .NET and Next.js [components](https://github.com/ika100/sdlc-foundry/blob/HEAD/docs/GLOSSARY.md#component), plus one GitOps repository per [system](https://github.com/ika100/sdlc-foundry/blob/HEAD/docs/GLOSSARY.md#system).
- It turns your sentence into a [spec](https://github.com/ika100/sdlc-foundry/blob/HEAD/docs/GLOSSARY.md#spec) with acceptance criteria.
- It builds the spec test-first, merges it on green CI and lets Argo CD deploy it.

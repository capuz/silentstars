---
repo: "rejot-dev/fragno"
name: "fragno"
description: "Fragno is a toolkit for building (and integrating) full-stack libraries: frontend, backend, database all-in-one."
readmeQualityOk: true
url: "https://github.com/rejot-dev/fragno"
homepage: "https://fragno.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
stars: 63
forks: 9
openIssues: 28
closedIssues: 14
watchers: 0
contributors: 9
recentReleases: 0
createdAt: "2025-07-16T09:13:55Z"
lastCommitAt: "2026-12-15T10:03:28Z"
lastReleaseAt: "2025-09-29T16:15:15Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 86
undervaluedScore: 48
maintainers: ["WilcoKruijer", "niklaskors"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1020704836/a74d1fc9-6599-475b-b044-b3fa8d1c0a7f"
discussionCount: 1
---

# Leyway

_An agent workspace where agents write the workflows that run your business._

[Overview](#overview) • [How it works](#how-it-works) • [Get started](#get-started) •
[Deploy](#deploy) • [Build on Leyway](#build-on-leyway) • [Repository](#repository)

routes; this view shows them read-only.</sub>

Leyway is an agent workspace built around programmatic tool calling (`codemode`). You direct agents
to create durable, deterministic workflows. Every component describes its tools in a `.d.ts` file,
which agents read to write code and workflows. The system is event-based: you and your agents decide
which events start which workflows. Each workspace is isolated, and can choose to send data to other
workspaces.

In code, APIs, and paths such as `apps/backoffice`, Leyway is called Backoffice.

> **Tip**
>
> To use Leyway without running it yourself, sign up at
> [leyway.com](https://leyway.com).

## Overview

You describe a process to an agent:

> "When Stripe reports a failed payment, look up the customer and draft a friendly reminder. Ask me
> before it's sent."

---
repo: "skvdhshuk-blip/hao-code"
name: "hao-code"
description: "Framework-free PHP Agent SDK for Anthropic, OpenAI Responses, and Chat Completions-compatible APIs—with tools, skills, streaming, multi-agent teams, sandboxing, and structured output."
readmeQualityOk: true
url: "https://github.com/skvdhshuk-blip/hao-code"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
stars: 84
forks: 7
openIssues: 0
closedIssues: 0
watchers: 7
contributors: 4
recentReleases: 0
createdAt: "2026-07-03T08:58:55Z"
lastCommitAt: "2026-12-14T09:50:03Z"
lastReleaseAt: "2026-07-16T15:21:19Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 85
undervaluedScore: 14
maintainers: ["skvdhshuk-blip", "pdonohoe02"]
openGraphImageUrl: "https://opengraph.githubassets.com/ed99edc53aea940e143aa15b8f803ccd00865dc07839fbd408ff676ade97c2bf/skvdhshuk-blip/hao-code"
---

# hao-code

A framework-free PHP Agent SDK for Anthropic, OpenAI Responses, and OpenAI Chat Completions-compatible APIs.

`hao-code` lets PHP applications embed an AI coding agent with tools, skills,
streaming output, multi-turn sessions, structured JSON results, durable human
approval, agent teams, cost tracking, abort control, credential pools, and
isolated runtime storage.

For the complete SDK reference, see [docs/SDK.md](https://github.com/skvdhshuk-blip/hao-code/blob/HEAD/docs/SDK.md).

Looking for a ready-to-use desktop application powered by HaoCode? See
[Hao Work](https://github.com/skvdhshuk-blip/hao-work).

## Requirements

- PHP `^8.1`
- Composer; Symfony `^6.4`, `^7.0`, or `^8.0` components are installed as package dependencies
- Optional `pcntl` and `posix` extensions for background agents and agent teams
- macOS `/usr/bin/sandbox-exec` or Linux `bubblewrap` when using the native local sandbox
- Optional `zstd` and `tar` when installing the Tokimo guest kernel/rootfs
- Optional Linux `bubblewrap`, or KVM plus `cloud-hypervisor` and `virtiofsd`, for the Tokimo backend
- Optional Windows Virtual Machine Platform plus its one-time SYSTEM service for the Tokimo backend

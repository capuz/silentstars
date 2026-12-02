---
repo: "Harsh-2002/Orva"
name: "Orva"
description: "Run functions fast on your own server. Orva is open-source Functions as a Service for JavaScript, TypeScript, and Python, with a workflow familiar to AWS Lambda and Cloudflare Workers users."
readmeQualityOk: true
url: "https://github.com/Harsh-2002/Orva"
homepage: "https://harsh-2002.github.io/Orva/"
language: "Go"
languages: ["Go"]
languagePcts: [66]
stars: 16
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-04-28T11:03:24Z"
lastCommitAt: "2026-12-02T09:28:47Z"
lastReleaseAt: "2026-12-01T00:14:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 48
maintainers: ["Harsh-2002", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e7421036c6a4c8f09b70c9d71c9bb96e8b032da8d197a212e3367f2b36c2d99b/Harsh-2002/Orva"
---

# Orva

**Run your functions fast on a Linux server you control.** Orva is open-source
Functions as a Service (FaaS). If you've used AWS Lambda or Cloudflare Workers,
the workflow is familiar: write a function, deploy it, and run it on demand.

Use JavaScript, TypeScript, or Python to handle webhooks, build small APIs, or
automate scheduled tasks. Manage deployments and see what ran from the built-in
dashboard or CLI.

[Website](https://harsh-2002.github.io/Orva/) ·
[Latest release](https://github.com/Harsh-2002/Orva/releases/latest) ·
[Documentation](https://harsh-2002.github.io/Orva/docs/)

## Install Orva

Run this on the Linux machine where you want to host Orva:

```sh
curl -fsSL https://github.com/Harsh-2002/Orva/releases/latest/download/install.sh | sh
```

The installer detects your setup. In a terminal, it offers **Docker Compose**
when available, **native Linux** (systemd or OpenRC), and **CLI only**. Without
a terminal, it defaults to Docker Compose if available, otherwise native Linux.
To choose explicitly, add `-s -- --docker`, `-s -- --bare-metal`, or
`-s -- --cli-only` after `sh`.

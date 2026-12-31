---
repo: "ThomasMichon/copilot-extensions"
name: "copilot-extensions"
description: "Copilot CLI plugin marketplace — worktree isolation, service lifecycle, and more"
readmeQualityOk: true
url: "https://github.com/ThomasMichon/copilot-extensions"
language: "Python"
languages: ["Python"]
languagePcts: [89]
stars: 5
forks: 15
openIssues: 866
closedIssues: 3340
watchers: 0
contributors: 22
recentReleases: 10
createdAt: "2026-05-26T21:52:58Z"
lastCommitAt: "2026-12-31T10:46:36Z"
lastReleaseAt: "2026-12-31T11:26:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 96
undervaluedScore: 82
maintainers: ["ThomasMichon"]
openGraphImageUrl: "https://opengraph.githubassets.com/c08a4ee494bb8a7bfa5032ca7f5249522898e1180110ff5a194fb5a8bf309b52/ThomasMichon/copilot-extensions"
---

# copilot-extensions

**Extend the reach of [Copilot](https://docs.github.com/copilot/how-tos/use-copilot-agents/use-copilot-cli)**
across repositories, machines, agents, harnesses and interaction surfaces.
For example, an agent can locate a related project, coordinate work with
a remote session and track the result without sharing a checkout.
[Choose the capabilities](https://github.com/ThomasMichon/copilot-extensions/blob/HEAD/docs/capabilities.md) for your own agent harness.

This repository supplies reusable components—not a preconfigured operator
harness. You own your repositories, workflow policy, accounts, credentials,
and deployment topology. A local capability does not require a machine fleet,
and installing the marketplace does not adopt your repositories.

## Install and Update

`copilot-extensions` installs its managed tools and services under
`~/.copilot-extensions/apps/<app>/` and places commands on your `PATH` under
`~/.local/bin/`. Every install and update comes from a **promoted release**
(an official `main` release or an opted-in local promoted build), never from a
raw `dev` or feature checkout.

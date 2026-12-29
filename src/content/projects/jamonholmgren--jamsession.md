---
repo: "jamonholmgren/jamsession"
name: "jamsession"
description: "Wrapper CLI for running various agent CLIs such as Claude, Codex, Copilot, Grok, Cursor, and maybe more"
readmeQualityOk: true
url: "https://github.com/jamonholmgren/jamsession"
homepage: "https://jamsession.jamon.dev"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [58, 40]
stars: 27
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-09-03T19:24:19Z"
lastCommitAt: "2026-12-29T08:03:21Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 87
undervaluedScore: 39
maintainers: ["jamonholmgren", "markrickert-agent"]
openGraphImageUrl: "https://opengraph.githubassets.com/99cfdda45720dbe9c44f227bd68b594cb17d4fcfee0be7871318b31cf4a330ae/jamonholmgren/jamsession"
---

# Jam Session

_An open-source project by [Jamon Holmgren](https://jamon.dev)._

A tiny CLI your favorite coding agent uses to summon other coding agents, and some useful skills and workflows that this enables.

Spin up any of the agents below and resume their sessions, view usage data, and more.

All in a few small bash scripts.

### Supported Agent Providers

* Codex
* Claude Code
* Cursor Agent
* Grok
* Copilot
* Devin
* Muse
* Antigravity (Google's `agy` CLI)
* _any other agent CLI -- just have your agent build an adapter for it!_

**Star this repo if you find it interesting!** I appreciate the support.

**No dependencies.**

## Install

The easiest way is to just tell your agent to install it with this prompt:

```
Install Jam Session by following https://jamsession.jamon.dev/install.md, then onboard me and teach me to use it effectively.
```

[Manual install steps below.](#install-manually)

## How to use Jam Session as a human

I like to have my _agent_ use Jam Session to manage other CLI-based agents.

Currently, we support the providers [listed above](#supported-agent-providers). But here's how I use it.

---
repo: "Extra-Chill/wp-coding-agents"
name: "wp-coding-agents"
description: "Run a personalized AI agent from the WordPress site root."
readmeQualityOk: true
url: "https://github.com/Extra-Chill/wp-coding-agents"
language: "Shell"
languages: ["Shell"]
languagePcts: [71]
stars: 39
forks: 3
openIssues: 84
closedIssues: 350
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-02-24T23:58:22Z"
lastCommitAt: "2026-12-22T12:42:23Z"
lastReleaseAt: "2026-04-28T02:35:13Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 96
undervaluedScore: 47
maintainers: ["homeboy-ci[bot]", "chubes4"]
openGraphImageUrl: "https://opengraph.githubassets.com/239bf05639815a0ffab1e23b8fdf7556fda01bc8f80e3082fd9ee9cbc7c8ef5f/Extra-Chill/wp-coding-agents"
---

# wp-coding-agents

Pi is the only managed agent runtime. Roadie provides the chat bridge and
requires Pi to install and verify successfully before configuring a service.
Use `ROADIE_PI_MODEL` to choose a model, or opt in to WP AI Gateway.

`--runtime` is no longer supported (#751). Old installation-profile runtime
keys are ignored and removed when the profile is next written. Existing
operator-owned runtime configuration and credentials are not removed.

# WP Coding Agents

**Composable coding agents for WordPress-powered workspaces.**

`wp-coding-agents` turns a WordPress install into the home base for an AI coding agent. WordPress provides the durable operating layer, Data Machine composes the agent's memory and instructions, a coding runtime executes work, and optional bridges or orchestrators connect the agent to humans and lab environments.

The goal is a focused agent context: each installed component contributes the guidance it owns, and unavailable components stay out of the prompt.

graphs install only through `--project-agent-bundle <slug>`; selecting a
WordPress agent for context does not project its chat model into native

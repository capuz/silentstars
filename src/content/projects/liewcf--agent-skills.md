---
repo: "liewcf/agent-skills"
name: "agent-skills"
description: "A collection of reusable, composable skills for extending agent capabilities. Each skill is a self-contained directory with documentation, examples, and reference material."
readmeQualityOk: true
url: "https://github.com/liewcf/agent-skills"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 16
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-02-01T17:33:13Z"
lastCommitAt: "2026-12-27T10:34:47Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 55
undervaluedScore: 24
maintainers: ["liewcf"]
openGraphImageUrl: "https://opengraph.githubassets.com/730da19f7f2f8281608504252c106755a9e5afabde1ae1d18e36e19dffd357eb/liewcf/agent-skills"
---

# Agent Skills

Reusable agent skills for Codex and compatible agent tools.

Each skill lives in its own folder with a `SKILL.md` entrypoint.

## Available skills

The repository currently contains these active skills:

| Name | Description |
| --- | --- |
| `plan-review` | Runs a manual multi-model implementation-plan review with judge and verifier stages. |
| `codex-refresh-default-model` | Diagnoses and safely repairs stale Linux Codex models, metadata, and defaults. |
| [`github-repo-booster`](https://github.com/liewcf/agent-skills/blob/HEAD/github-repo-booster/) | Audits GitHub listings, demos and installation steps to help first-time visitors get a working result. |

`codex-reset-credit` is retired and kept only as a reference. The current ChatGPT
Codex app displays usage limits and reset times directly, so do not install it
for new setups.

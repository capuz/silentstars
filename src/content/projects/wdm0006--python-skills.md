---
repo: "wdm0006/python-skills"
name: "python-skills"
description: "a set of claude skills for python development (and more) based on mcginniscommawill.com writings."
readmeQualityOk: true
url: "https://github.com/wdm0006/python-skills"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 129
forks: 21
openIssues: 2
closedIssues: 26
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2026-01-15T16:03:34Z"
lastCommitAt: "2026-12-26T20:40:12Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 97
undervaluedScore: 42
maintainers: ["wdm0006", "obvious-autobuild[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c290d1f4725cf438ef7ed7381ba0fa84ac00d297b1850c58552f163b679c6542/wdm0006/python-skills"
---

# Developer skills for coding agents

Install individual skills for Codex, Cursor or GitHub Copilot, or choose a Claude Code bundle.
The collection grew from the [Python library development guide](https://mcginniscommawill.com/guides/python-library-development/)
and now covers Go, Swift, Rust, Scala, browser extensions, UI design, data analysis and delivery.

[Quick start](#quick-start) · [Choose a workflow](#choose-a-workflow) · [All skills](#available-skills) · [Claude Code bundles](#plugin-bundles) · [Contributing](https://github.com/wdm0006/python-skills/blob/HEAD/CONTRIBUTING.md)

## Quick start

### Codex, Cursor and GitHub Copilot

From your project root, use Node.js and the [skills CLI](https://github.com/vercel-labs/skills).
List the available skills, then install the ones you want. This example installs
cinematic UI, browser verification and prose editing for Codex.

```bash
npx skills@1.12.2 add wdm0006/python-skills --list
npx skills@1.12.2 add wdm0006/python-skills -a codex --skill directing-cinematic-ui verifying-ui-with-playwright editing-prose-with-riff
```

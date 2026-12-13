---
repo: "vrknetha/symphony-forge"
name: "symphony-forge"
description: "Symphony Forge is a command-line software factory tool that takes a code change from an idea to a merged pull request. AI coding agents (Claude Code, Codex, Antigravity) plan, build, test and review the change; a person approves plans and merges."
readmeQualityOk: true
url: "https://github.com/vrknetha/symphony-forge"
language: "Python"
languages: ["Python"]
languagePcts: [87]
stars: 7
forks: 2
openIssues: 47
closedIssues: 24
watchers: 0
contributors: 8
recentReleases: 10
createdAt: "2026-11-25T15:14:28Z"
lastCommitAt: "2026-12-13T18:17:42Z"
lastReleaseAt: "2026-12-07T01:01:28Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 55
maintainers: ["vrknetha"]
openGraphImageUrl: "https://opengraph.githubassets.com/9674e346ffd99b5ab86c9c6f225c2db2b3174f3a3156d705d8f6b2ed91d096cd/vrknetha/symphony-forge"
---

# Symphony Forge

**A software factory for your repository.**

Describe a change in Claude Code or Codex. For a feature, Forge drafts a plan, has a second agent read it, and asks you to approve it once. Its background runner then gives each ready part to a builder and takes it through review and tests to a pull request you can merge.

Install from PyPI with `uv`:

```sh
uv tool install --python 3.11 symphony-forge
```

Open your agent in a GitHub repo and say:

**“Set up Forge in this repo. My first idea is to let users export their search results as a CSV. Show me the plan.”**

Symphony Forge is inspired by OpenAI’s [Symphony specification](https://github.com/openai/symphony/blob/main/SPEC.md). OpenAI does not publish or endorse Forge.

## Results so far

Forge's own repository, 2026-11-25 to 2026-12-03 (UTC).
The counts include fixes and story parts that merged in these nine days.

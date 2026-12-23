---
repo: "humanfia/flowverse"
name: "flowverse"
description: "The community flow manifest repository."
readmeQualityOk: true
url: "https://github.com/humanfia/flowverse"
homepage: "https://humanfia.ai/flows/"
language: "Vue"
languages: ["Vue", "TypeScript"]
languagePcts: [51, 42]
topics: ["ai-agents", "coding-agents", "flows", "humanize", "package-index"]
stars: 6
forks: 6
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2026-08-12T05:32:44Z"
lastCommitAt: "2026-12-23T10:44:00Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 85
undervaluedScore: 66
maintainers: ["futrime", "antoinegg1", "DongyunZou"]
openGraphImageUrl: "https://opengraph.githubassets.com/edaad69f25b9aa809b03118099956b50ea881e679e055e69a22989c119e0fbcc/humanfia/flowverse"
---

# flowverse

The official index of [humanize](https://github.com/humanfia/humanize) flows, browsable at
[humanfia.ai/flowverse](https://humanfia.ai/flowverse/).

This repository holds no flow code. Each flow lives in a public GitHub repository, and this index
points at each by a ref in `verse/<flow>/hmz.toml` (or `verse/<owner>/<flow>/hmz.toml` for
community flows). Versions come from that repository's git tags, and `hmz` pins the commit of the
version it installs.

## Layout

The root [`hmz.toml`](https://github.com/humanfia/flowverse/blob/HEAD/hmz.toml) declares this repository as a flowverse whose flows live under
[`verse/`](https://github.com/humanfia/flowverse/blob/HEAD/verse/). Each directory there holds a ref to a flow:

```toml
format = "0"
type = "ref"

[ref]
of = "flow"
url = "git+https://github.com/humanfia/flows#ralph_loop"
```

---
repo: "VirInvictus/dragon-agents"
name: "dragon-agents"
description: "Research, audit and engineering review agents for Codex and ZCode, with role-based routing, scoped write handoffs, issue triage, documentation verification and evaluation protocols."
readmeQualityOk: true
url: "https://github.com/VirInvictus/dragon-agents"
homepage: "https://virinvictus.github.io/codex/dragon-agents/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai-agents", "ci-triage", "code-review", "developer-tools", "documentation-audit", "research-agents", "subagents", "zcode", "zcode-plugin", "codex"]
stars: 6
forks: 0
openIssues: 9
closedIssues: 87
watchers: 0
contributors: 1
recentReleases: 9
createdAt: "2026-09-04T01:13:34Z"
lastCommitAt: "2026-12-27T15:41:14Z"
lastReleaseAt: "2026-11-11T04:55:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 96
undervaluedScore: 65
maintainers: ["VirInvictus", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1206f5d116474276cd6fdb2e816d027e69771ada48693a490186c5e66885003c/VirInvictus/dragon-agents"
fundingLinks: ["GITHUB:https://github.com/VirInvictus", "LIBERAPAY:https://liberapay.com/bdkl"]
---

# Dragon Agents

Two agent editions share this repository's default branch. Each owns its
roster, workflow guide, version, and release notes.

| Edition | Start here | Release line |
| --- | --- | --- |
| Codex | [Profiles, routing, and installation](https://github.com/VirInvictus/dragon-agents/blob/HEAD/codex/README.md) | `codex-v*` |
| ZCode | [Marketplace plugin and charters](https://github.com/VirInvictus/dragon-agents/blob/HEAD/zcode/README.md) | `v*` |

The root marketplace entry loads the plugin from `zcode/`. The root
`.codex` and `.agents` links give Codex one repo-scoped discovery path for
the content in `codex/`.

## Architecture and evaluation

The editions share a repository, not a runtime. Codex separates research profiles, routing decisions and approved write handoffs; the main chat owns edits and publication. Routing inputs describe permissions already granted by the host rather than granting permissions themselves.

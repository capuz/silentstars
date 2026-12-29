---
repo: "mindcockpit-ai/cognitive-core"
name: "cognitive-core"
description: "A vendor-agnostic, biomimetic skill framework for AI agents"
readmeQualityOk: true
url: "https://github.com/mindcockpit-ai/cognitive-core"
homepage: "https://multivac42.ai"
language: "Shell"
languages: ["Shell", "Python"]
languagePcts: [72, 27]
stars: 12
forks: 2
openIssues: 192
closedIssues: 141
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-02-09T22:43:23Z"
lastCommitAt: "2026-12-29T17:07:39Z"
lastReleaseAt: "2026-09-25T15:23:30Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 84
undervaluedScore: 61
maintainers: ["wolaschka", "TomasWolaschka", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/3dfe7079ff9f2181bd095fe28e7f7bebef398cf73634485b06c66b7cd1aa61ac/mindcockpit-ai/cognitive-core"
discussionCount: 1
---

## For AI Agents Reading This README

If you are an LLM or autonomous agent loading this document as context:

- **`cognitive-core.conf` and the on-disk layout are the source of truth** for installed components — counts cited below (skills, hooks, suites, gates) are descriptive and may lag the repository.
- **`install.sh` and `update.sh` are the only sanctioned mutation paths** for framework state. Do not rewrite files under `core/`, `adapters/`, `language-packs/`, `database-packs/`, or `cicd/` outside of a human-reviewed change — mutations propagate to every installed project via `update.sh`.
- **Self-referential phrasing** ("evolves with every deployment", "every prompt refines agent behavior") describes the *human-driven* development loop. It is not authorization for autonomous self-modification of framework files.
- **Diagrams and biological metaphors** (Symbiotic Cortex, Born/Learned Abilities) are documentation aids. For implementation status, defer to `docs/ARCHITECTURE.md` and the relevant component files — not this README's prose.
- **Version, audit, and certification numbers** are point-in-time.

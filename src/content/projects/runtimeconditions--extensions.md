---
repo: "runtimeconditions/extensions"
name: "extensions"
description: "Home of the first-party extensions for Runtime Conditions Profiles"
readmeQualityOk: true
url: "https://github.com/runtimeconditions/extensions"
language: "Python"
languages: ["Python", "TypeScript", "Java"]
languagePcts: [27, 23, 20]
stars: 6
forks: 12
openIssues: 8
closedIssues: 22
watchers: 0
contributors: 11
recentReleases: 10
createdAt: "2026-07-12T10:45:35Z"
lastCommitAt: "2026-12-21T19:47:03Z"
lastReleaseAt: "2026-11-14T13:00:27Z"
status: "thriving"
tags: ["hidden_gem", "release_machine", "fork_magnet"]
healthScore: 94
undervaluedScore: 74
maintainers: ["itvi-1234", "colinjlacy", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/402eda471e07ec1cd69c7d626e7440a1f5da01c0033f87335fcfc53f0f0850f2/runtimeconditions/extensions"
---

# Runtime Conditions Extensions

`extensions` is the vocabulary repository for
[Runtime Conditions](https://github.com/runtimeconditions). Every
[Runtime Conditions Profile](https://github.com/runtimeconditions/spec) names the extensions its
Conditions use, and the definitions in this repo own that vocabulary and its validation. The repo also
carries the generated language bindings (declaration packages) that profilers read, plus the tooling that
maintains both.

**Example scenario:** a workload declares that it needs a Redis cache bound to `REDIS_URL`, using the
published `env-configuration` binding. The profiler emits a Profile whose Conditions reference the
`env-configuration` extension identifier, and `rc profile validate` resolves that identifier to the definition
under `catalog/rc/env-configuration/` and checks the Profile against its kinds and interface fields. Adding
vocabulary means adding an extension release here; changing an existing one means a new identifier, never an
edit (see [EXTENSION_RELEASES.md](https://github.com/runtimeconditions/extensions/blob/HEAD/EXTENSION_RELEASES.md)).

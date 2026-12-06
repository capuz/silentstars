---
repo: "UIBC/uibc-core"
name: "uibc-core"
description: "UIBC Core — an executable protocol for bounded-lifecycle autonomy：registry, evidence, gates. Reference implementation + conformance tests. Theory SSOT: zhaoxinghua09-cell/lgd-theory. 代码 Apache-2.0；理论文本保留所有权利。"
readmeQualityOk: true
url: "https://github.com/UIBC/uibc-core"
homepage: "https://uibc.github.io/uibc-core/"
language: "Python"
languages: ["Python"]
languagePcts: [95]
topics: ["agent-protocol", "agent-safety", "autonomous-systems", "evidence", "provenance", "registry", "sigstore", "verification", "supply-chain-security", "ai-agents"]
stars: 11
forks: 2
openIssues: 2
closedIssues: 2
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-09-17T16:52:14Z"
lastCommitAt: "2026-12-06T12:26:49Z"
lastReleaseAt: "2026-11-24T23:52:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 56
maintainers: ["zhaoxinghua09-cell", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/7a21b5dc7ad82174c26288e955ef550344b798e9c4e20709e167f5f1241a7c5b/UIBC/uibc-core"
discussionCount: 0
---

# uibc-core

**Name note:** UIBC here means *Uniform Identity-Behavior Chain* — an agent-evidence verifier.
It is **not** the clinical chemistry assay of the same acronym (unsaturated iron binding capacity),
and it is unrelated to the UIBCDF computational-biology organisation.

**Verdict scope travels with the verdict.** Every report carries `result_scope`
(`anchored` / `unanchored` / `unattested`) and `result_label` (`PASS(unanchored)`).
`unanchored` means the seal key came out of the package under test, so a
substitution is internally consistent and indistinguishable (benchmark case M17);
only `--pubkey` or `--key` — a channel the package does not control — earns
`anchored`. Quoting a bare `PASS` without its scope is a misquote.

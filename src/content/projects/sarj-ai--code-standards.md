---
repo: "sarj-ai/code-standards"
name: "code-standards"
description: "Deterministic standards for Python, TypeScript, SQL, IaC, and repository policy."
readmeQualityOk: true
url: "https://github.com/sarj-ai/code-standards"
homepage: "https://engineering.sarj.ai/projects/code-standards/"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [71, 27]
topics: ["ast", "claude-code", "code-quality", "code-review", "developer-tools", "eslint-plugin", "linter", "linting", "monorepo", "pre-commit"]
stars: 9
forks: 1
openIssues: 1087
closedIssues: 94
watchers: 0
contributors: 11
recentReleases: 0
createdAt: "2026-05-20T17:18:18Z"
lastCommitAt: "2026-12-14T19:53:33Z"
lastReleaseAt: "2026-08-10T18:12:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 81
undervaluedScore: 45
maintainers: ["nmaswood", "Fatma-Moanes"]
openGraphImageUrl: "https://opengraph.githubassets.com/0b012d2425efb5551b2fcc6ee4c318f30cdd6c4d34b141ba9c03520793bc85b7/sarj-ai/code-standards"
---

# Code Standards

One deterministic quality gate for Sarj Python, TypeScript, Swift, Kotlin, shell, SQL, IaC, and repository policy.

Every repository receives one complete policy, including all 43 library policies. There is no standard/application selection. Legacy profile fields and preset filenames remain read-compatible aliases; newly written manifests omit the profile field. Warning-stage rules retain their reviewed severity. Rules requiring repository-specific boundaries still require those explicit options.

Adopt the complete policy, local hooks, and CI with one command:

```bash
uvx --no-config --isolated --python 3.15 --from code-standards code-standards setup
```

The canonical staged check includes semantic lint and repository policy; do not install a second Repo Standards hook.

Verify deployed applications with `code-standards web-security web-policy.json`. The [application security policy](https://github.com/sarj-ai/code-standards/blob/HEAD/.github/SECURITY.md#application-security-policy) describes response headers, authentication probes, browser artifact scans, and credential boundaries.

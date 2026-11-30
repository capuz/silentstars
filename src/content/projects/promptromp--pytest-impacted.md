---
repo: "promptromp/pytest-impacted"
name: "pytest-impacted"
description: "A pytest plugin that selectively runs tests affected by codechanges via git introspection, ASL parsing, and dependency graph analysis."
readmeQualityOk: true
url: "https://github.com/promptromp/pytest-impacted"
homepage: "https://promptromp.github.io/pytest-impacted/"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["ci", "pytest", "python", "python3", "unit-testing"]
stars: 37
forks: 4
openIssues: 1
closedIssues: 7
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2025-05-12T02:50:48Z"
lastCommitAt: "2026-11-30T15:19:10Z"
lastReleaseAt: "2025-05-31T22:46:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 59
maintainers: ["adamhadani", "dependabot[bot]", "YoungiiJC"]
openGraphImageUrl: "https://opengraph.githubassets.com/c748cfe08b7753aa2390ab23a7dde254f0b16fe6b57d773fa43b6eaa5122a702/promptromp/pytest-impacted"
---

# pytest-impacted

**Run only the tests that matter.** A pytest plugin that uses git diff, AST parsing, and dependency graph analysis to selectively run tests impacted by your code changes.

```bash
pytest --impacted --impacted-module=my_package     # uncommitted changes
pytest --impacted --impacted-module=my_package \
       --impacted-git-mode=branch \
       --impacted-base-branch=main                 # branch changes vs main
```

---

## Key Features

| | Feature | Details |
|---|---|---|
| :zap: | **Fast feedback** | Only runs tests affected by your changes — skip the rest |
| :deciduous_tree: | **Dependency-aware** | Follows import chains transitively, not just direct file changes, including modules imported by name: `importlib.import_module("pkg.mod")`, `mock.patch("pkg.mod.func")`, `monkeypatch.setattr("pkg.mod.attr", …)` |
| :gear: | **No imports at analysis time** | Filesystem discovery + AST parsing — no module-level side effects |
| :test_tube: | **pytest-native** | Works as a standard pytest plugin with familiar CLI options, including under pytest-xdist (`-n auto`) |

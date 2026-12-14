---
repo: "Goldbach-Proofs/goldbach-web"
name: "goldbach-web"
description: "Goldbach web runtime and read-only proof data interfaces"
readmeQualityOk: true
url: "https://github.com/Goldbach-Proofs/goldbach-web"
language: "Python"
languages: ["Python"]
languagePcts: [77]
stars: 5
forks: 16
openIssues: 9
closedIssues: 2
watchers: 0
contributors: 15
recentReleases: 0
createdAt: "2026-12-02T09:13:18Z"
lastCommitAt: "2026-12-14T19:19:05Z"
status: "newborn"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 83
undervaluedScore: 58
maintainers: ["Crescent12138", "kingsznhone", "CGandGameEngineLearner"]
openGraphImageUrl: "https://opengraph.githubassets.com/976fa83c5b5d863514392da5b3309b711e5866694ac18d02383cb0ea6be2cb59/Goldbach-Proofs/goldbach-web"
discussionCount: 2
---

# Goldbach Web

Goldbach's web runtime is released from this repository. The proof catalogue and Lean sources are read from the upstream proof repository. Runtime claims, verdicts and points stay in the environment's databases.

## 管理控制台

数学组和技术组可在 `/admin/` 使用控制平面令牌登录。权限、功能、统计口径和本地演示见[管理控制台手册](https://github.com/Goldbach-Proofs/goldbach-web/blob/HEAD/docs/admin-console.md)。前端源码放在 `admin/`，发布文件放在 `deploy/admin/`，后端继续使用 Python 控制平面。

## Data

The independent data timer fetches branch refs into a bare Git store. It publishes the catalogue, roadmap and verified import index under an atomic `current` link and retains four snapshots by default. Historical Lean files stay in Git. The index is generated upstream by CI and is absent from the upstream Git tree. The synchronizer checks its SHA-256 entries against merged Lean blobs before publishing them. An incomplete sync leaves the previous snapshot active.

`/versions` compares two branches or full commit IDs. Its API exposes paginated file and line statistics, per-file Lean patches and versioned catalogue or source content. Claims, verdicts, points and presence belong to the database and are excluded from snapshots.

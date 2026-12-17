---
repo: "mgarlabx/edukors_graph"
name: "edukors_graph"
description: "An open framework for creating adaptive learning experiences. It turns courses into dynamic knowledge graphs, allowing content, activities, and assessments to adjust to each learner’s progress, needs, and goals, with support for AI-powered personalization, multilingual learning, and offline use."
readmeQualityOk: true
url: "https://github.com/mgarlabx/edukors_graph"
language: "PHP"
languages: ["PHP", "HTML"]
languagePcts: [51, 41]
stars: 17
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-09-17T21:06:41Z"
lastCommitAt: "2026-12-17T22:57:31Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 75
undervaluedScore: 40
maintainers: ["mgarlabx", "mgarlabx2"]
openGraphImageUrl: "https://opengraph.githubassets.com/8579326c555aad674f154f66488a4ca57c0d4142efe451db0e6eed2c8f4b98e8/mgarlabx/edukors_graph"
---

# Edukors Graph

### Courses that branch, adapt and meet every student where they are, empowered by Large Language Models (LLM) and Decision Models.

An open standard and the tools around it for building **learning graphs**: courses described as **nodes** (what the student sees) and **edges** (where they go next).

```mermaid
flowchart LR
    S([👋 Start]) --> D{{🎯 Diagnose<br/>gaps & goals}}
    D -->|already knows| A[⚡ Advanced track]
    D -->|needs basics| B[🧱 Foundations]
    B --> C[📚 Core lesson]
    A --> C
    C --> Q{{✅ Check<br/>understanding}}
    Q -->|struggled| R[🔁 Reinforce]
    R --> C
    Q -->|mastered| F([🏁 Finish])
```

---

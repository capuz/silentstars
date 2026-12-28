---
repo: "tamnd/learn3"
name: "learn3"
description: "A learning platform in Go: posts, notes, blog, groups, chat and questions around one map of concepts. Use each feature as a library, or run one binary."
readmeQualityOk: true
url: "https://github.com/tamnd/learn3"
language: "Go"
languages: ["Go"]
languagePcts: [90]
topics: ["blog", "chat", "education", "go", "golang", "knowledge-graph", "learning", "mathematics", "mathml", "note-taking"]
stars: 8
forks: 1
openIssues: 6
closedIssues: 4
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-27T01:39:15Z"
lastCommitAt: "2026-12-28T08:00:21Z"
lastReleaseAt: "2026-12-28T01:53:26Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 52
maintainers: ["tamnd", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d3910a84ac48a6c0e47e65fe95c4814058b837dd44b0c52f55deb1144bbda6c8/tamnd/learn3"
---

# learn3

learn3 is a platform for people who learn a subject by themselves and with others. It joins posts, notes, a blog, groups, chat and questions with the text that people learn from. The first subject is mathematics, with the content of [Math 3.0](https://math3.tamnd.com).

Everything that a person writes can point to a concept, a theorem or an exercise. The page of a theorem then shows your notes on it, the questions of others about it, and the articles that explain it.

**State:** early work. The [milestones](https://github.com/tamnd/learn3/issues?q=label%3Amilestone) show what is done and what comes next.

## Design

- One Go module. Each feature is a package that you can import by itself. There is no `internal/` folder.
- One binary with all features and one data folder.
- SQLite is the default database. Postgres is an option.
- Pages are HTML from the server. There is no Node and no front end build.
- Each feature can export and erase the data of a person.

[docs/architecture.md](https://github.com/tamnd/learn3/blob/HEAD/docs/architecture.md) has the packages and the rules between them.

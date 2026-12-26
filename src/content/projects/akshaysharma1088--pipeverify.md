---
repo: "akshaysharma1088/pipeverify"
name: "pipeverify"
description: "Check that a pipeline change left the data right, not just the job green"
readmeQualityOk: true
url: "https://github.com/akshaysharma1088/pipeverify"
homepage: "https://pypi.org/project/pipeverify/"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["cicd", "data-diff", "data-engineering", "data-quality", "duckdb", "gitub-actions", "llm-agents"]
stars: 17
forks: 9
openIssues: 10
closedIssues: 14
watchers: 1
contributors: 11
recentReleases: 9
createdAt: "2026-10-21T18:12:45Z"
lastCommitAt: "2026-12-26T20:39:56Z"
lastReleaseAt: "2026-12-03T21:25:31Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 91
undervaluedScore: 57
maintainers: ["akshaysharma1088", "github-actions[bot]", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/1ad40d8a7b6786cfaf709f3e9980b7b29b6aed5d4a76d60ae89c8c75794f82b6/akshaysharma1088/pipeverify"
discussionCount: 4
---

Check that a change left the data right, not just the job green. pipeverify compares tables
before and after a change, and against the raw source, and returns <b>PASS</b>, <b>REVIEW</b> or <b>BLOCK</b>.
Works with SQL, Spark, dbt, Airflow, or a fix written by an AI agent.

---

A pipeline change can pass every test, finish on time and keep the schema intact while quietly
dropping rows, duplicating keys or changing what a column means. More of these changes are now
written by AI coding agents, which makes "the job succeeded" an even weaker signal.

pipeverify compares your tables **before and after** a change and gives a verdict:

| Verdict | Meaning | Default CI behaviour |
|---|---|---|
| ✅ **PASS** | The data is the same where it should be. | Merge |
| 🟡 **REVIEW** | Something changed that tests would not catch. A person should look. | Merge allowed, flagged |
| ⛔ **BLOCK** | The change damages the data. | Fail the check |
